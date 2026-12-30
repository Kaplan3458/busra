/* Sayfaların çalışması. Ürün ve ayarlar urunler.js dosyasındadır. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);

  function el(ad, ozellik, ...cocuk) {
    const e = document.createElement(ad);
    for (const [k, v] of Object.entries(ozellik || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "metin") e.textContent = v; else e.setAttribute(k, v);
    }
    e.append(...cocuk.filter(Boolean));
    return e;
  }
  const fiyatYaz = (f) => typeof f === "number" ? f.toLocaleString("tr-TR") + " TL" : (f || "Fiyat sorun");
  const adres = (u) => "urun.html?u=" + encodeURIComponent(u.id);
  const whatsapp = (mesaj) => "https://wa.me/" + AYARLAR.whatsapp + (mesaj ? "?text=" + encodeURIComponent(mesaj) : "");

  // WhatsApp bağlantıları: <a data-whatsapp="hazır mesaj">
  document.querySelectorAll("[data-whatsapp]").forEach((a) => { a.href = whatsapp(a.dataset.whatsapp); });

  if (AYARLAR.hazirlik) {
    document.head.append(el("meta", { name: "robots", content: "noindex" }));
    document.body.prepend(el("p", { class: "hazirlik", metin: "Bu site hazırlık aşamasında. Fiyatlar ve bilgiler örnektir." }));
  }

  function kart(u) {
    const f = u.fotograflar[0];
    const satildi = u.durum === "Satıldı";
    return el("a", { class: "kart" + (satildi ? " satildi" : ""), href: adres(u) },
      el("img", { src: f.dosya, alt: f.tarif, width: 618, height: 824, loading: "lazy", class: f.duzFon ? "duz-fon" : null }),
      el("span", { class: "kart-ad", metin: u.ad }),
      el("span", { class: "kart-fiyat", metin: satildi ? "Satıldı" : fiyatYaz(u.fiyat) + (u.durum === "Tek parça" ? ", tek parça" : "") }));
  }

  /* Ana sayfa: raf */
  const raf = $("#raf");
  if (raf) {
    AYARLAR.raf.forEach((r) => {
      const u = URUNLER.find((x) => x.id === r.id);
      if (!u) return;
      const a = el("a", { href: adres(u) }, el("img", { src: r.gorsel, alt: "" }), el("span", { metin: u.ad }));
      a.style.flexGrow = r.genislik;
      raf.append(a);
    });
  }

  /* Ana sayfa: eserler ve süzgeç */
  const liste = $("#liste");
  if (liste) {
    const ozel = $("#ozel-siparis");
    const suzgec = $("#suzgec");
    const TUMU = "Tümü";
    const gecerli = (k) => AYARLAR.kategoriler.includes(k) ? k : TUMU;
    let secili = gecerli(new URLSearchParams(location.search).get("kategori"));

    function ciz() {
      const gosterilen = secili === TUMU ? URUNLER : URUNLER.filter((u) => u.kategoriler.includes(secili));
      liste.replaceChildren(...gosterilen.map(kart), ozel);
      suzgec.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === secili)));
      $("#sonuc").textContent = gosterilen.length + " eser gösteriliyor";
    }
    [TUMU, ...AYARLAR.kategoriler].forEach((k) => {
      const b = el("button", { type: "button", metin: k });
      b.addEventListener("click", () => {
        secili = k;
        try { history.replaceState(null, "", k === TUMU ? location.pathname : "?kategori=" + encodeURIComponent(k)); } catch (e) { /* dosyadan açılınca gerekmez */ }
        ciz();
      });
      suzgec.append(b);
    });
    ciz();
    // Başka sayfadan "#eserler" ya da "#atolye" ile gelindiyse, liste dolduktan sonra oraya in
    if (location.hash) { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
  }

  /* Ürün sayfası */
  const urun = $("#urun");
  if (urun) {
    const u = URUNLER.find((x) => x.id === new URLSearchParams(location.search).get("u"));
    if (!u) {
      document.title = "Eser bulunamadı | Büşra Özdoğan Ceramic Studio";
      $("#bulunamadi").hidden = false;
      return;
    }
    urun.hidden = false;
    document.title = u.ad + " | Büşra Özdoğan Ceramic Studio";
    $("#ad").textContent = u.ad;
    $("#fiyat").textContent = u.durum === "Satıldı" ? "Satıldı" : fiyatYaz(u.fiyat);
    $("#aciklama").textContent = u.aciklama;

    const buyuk = $("#buyuk");
    const kucuk = $("#kucuk");
    function goster(i) {
      const f = u.fotograflar[i];
      buyuk.src = f.dosya; buyuk.alt = f.tarif;
      buyuk.classList.toggle("duz-fon", !!f.duzFon);
      kucuk.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    }
    if (u.fotograflar.length > 1) {
      u.fotograflar.forEach((f, i) => {
        const b = el("button", { type: "button", "aria-label": (i + 1) + ". fotoğrafı göster: " + f.tarif },
          el("img", { src: f.dosya, alt: "", class: f.duzFon ? "duz-fon" : null }));
        b.addEventListener("click", () => goster(i));
        kucuk.append(b);
      });
    } else { kucuk.remove(); }
    goster(0);

    const satildi = u.durum === "Satıldı";
    const cumle = satildi
      ? "Merhaba, satılan '" + u.ad + "' eserinin bir benzeri hakkında bilgi almak istiyorum."
      : "Merhaba, '" + u.ad + "' hakkında bilgi almak istiyorum.";
    const link = location.protocol.startsWith("http") ? "\n" + location.origin + location.pathname + "?u=" + encodeURIComponent(u.id) : "";
    $("#sor").href = whatsapp(cumle + link);
    $("#sor-yazi").textContent = satildi ? "Benzerini WhatsApp'tan sor" : "WhatsApp'tan sor";
    $("#mesaj").textContent = "Mesajın hazır gelir: “" + cumle + "”";

    const satir = (k, v) => el("div", null, el("dt", { metin: k }), el("dd", { metin: v }));
    $("#bilgiler").append(satir("Durum", u.durum), ...Object.entries(u.bilgiler || {}).map(([k, v]) => satir(k, v)));

    // Önce ortak kategorisi çok olanlar
    const ortak = (x) => x.kategoriler.filter((k) => u.kategoriler.includes(k)).length;
    const benzer = URUNLER.filter((x) => x !== u && x.durum !== "Satıldı" && ortak(x)).sort((a, b) => ortak(b) - ortak(a)).slice(0, 4);
    if (benzer.length) $("#benzer").append(...benzer.map(kart)); else $("#benzer-bolum").remove();
  }
})();
