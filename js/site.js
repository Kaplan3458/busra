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

  /* Beğendiklerim: yalnızca bu tarayıcıda saklanır */
  const ANAHTAR = "begendiklerim";
  let begeniler = [];
  try { const k = JSON.parse(localStorage.getItem(ANAHTAR)); if (Array.isArray(k)) begeniler = k; } catch (e) { /* saklama kapalı olabilir */ }
  begeniler = begeniler.filter((id) => URUNLER.some((u) => u.id === id));
  const KALP = '<svg width="24" height="24" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33C6 24 2 14 6 8C10 2 18 4 20 11C23 3 32 2 35 9C38 17 30 26 20 33Z"/></svg>';
  function sayiYaz() {
    document.querySelectorAll("[data-begeni-sayisi]").forEach((s) => { s.hidden = !begeniler.length; s.textContent = " (" + begeniler.length + ")"; });
  }
  function begenDegistir(id) {
    begeniler = begeniler.includes(id) ? begeniler.filter((x) => x !== id) : [...begeniler, id];
    try { localStorage.setItem(ANAHTAR, JSON.stringify(begeniler)); } catch (e) { /* bu ziyaret boyunca çalışır */ }
    sayiYaz();
    document.dispatchEvent(new Event("begeni"));
    return begeniler.includes(id);
  }
  sayiYaz();

  function kart(u) {
    const f = u.fotograflar[0];
    const satildi = u.durum === "Satıldı";
    const begen = el("button", { type: "button", class: "begen", "aria-pressed": String(begeniler.includes(u.id)), "aria-label": u.ad + ", beğendiklerime ekle" });
    begen.innerHTML = KALP;
    begen.addEventListener("click", () => begen.setAttribute("aria-pressed", String(begenDegistir(u.id))));
    return el("div", { class: "kart" + (satildi ? " satildi" : "") }, el("a", { href: adres(u) },
      el("img", { src: f.dosya, alt: f.tarif, width: 618, height: 824, loading: "lazy", class: f.duzFon ? "duz-fon" : null }),
      el("span", { class: "kart-ad", metin: u.ad }),
      el("span", { class: "kart-fiyat", metin: satildi ? "Satıldı" : fiyatYaz(u.fiyat) + (u.durum === "Tek parça" ? ", tek parça" : "") })), begen);
  }

  /* Ana sayfa: raf */
  const raf = $("#raf");
  if (raf) {
    if (AYARLAR.baslik) $("#raf-baslik").textContent = AYARLAR.baslik;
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

  /* Yorumlar */
  const yorumBolum = $("#yorumlar");
  if (yorumBolum) {
    const konu = yorumBolum.dataset.konu;
    const sec = (liste) => liste.filter((y) => !konu || y.konu === konu);
    let gelen = sec(AYARLAR.yorumlar);
    const ornek = !gelen.length && AYARLAR.hazirlik;
    if (ornek) gelen = sec(AYARLAR.ornekYorumlar || []);
    const yildizlar = (n) => { const s = el("span", { class: "yildizlar", role: "img", "aria-label": "5 üzerinden " + n }); s.style.setProperty("--dolu", n / 5 * 100 + "%"); return s; };
    if (gelen.length) {
      const puanli = gelen.filter((y) => y.puan >= 1 && y.puan <= 5);
      if (puanli.length) {
        const ort = Math.round(puanli.reduce((t, y) => t + y.puan, 0) / puanli.length * 10) / 10;
        if (ornek) { $("#ortalama").remove(); yorumBolum.append(el("p", { class: "ornek-not", metin: "örnek" })); }
        else $("#ortalama").append(yildizlar(ort), " " + ort.toLocaleString("tr-TR") + " / 5, " + puanli.length + " değerlendirme");
      } else $("#ortalama").remove();
      $("#yorum-liste").append(...gelen.map((y) => el("figure", null, y.puan ? yildizlar(y.puan) : null, el("blockquote", { metin: y.yazi }), y.kisi ? el("figcaption", { metin: y.kisi + (y.konu === "workshop" ? ", workshop" : "") }) : null)));
      yorumBolum.hidden = false;
    }
  }

  /* Yorum formu */
  const yorumForm = $("#yorum-form");
  if (yorumForm) {
    yorumForm.addEventListener("submit", (e) => {
      e.preventDefault();
      location.href = whatsapp(["Merhaba, yorum bırakmak istiyorum.", "Konu: " + $("#y-konu").value, "Puan: " + yorumForm.elements.puan.value + " / 5",
        "Yorum: " + $("#y-yazi").value.trim(), "Ad: " + $("#y-kisi").value.trim(), $("#y-izin").checked ? "Sitede yayımlanabilir." : "Sitede yayımlanmasın."].join("\n"));
    });
  }

  /* Beğendiklerim sayfası */
  const begeniListe = $("#begeni-liste");
  if (begeniListe) {
    const goster = () => {
      const secilen = begeniler.map((id) => URUNLER.find((u) => u.id === id));
      begeniListe.replaceChildren(...secilen.map(kart));
      $("#begeni-yazi").textContent = secilen.length ? secilen.length + " eser seçtin. Hepsini tek mesajla sorabilirsin." : "Henüz eser seçmedin. Eserlerin köşesindeki kalbe basınca burada toplanır.";
      $("#begeni-bos").hidden = !!secilen.length;
      $("#begeni-sor").hidden = !secilen.length;
      $("#begeni-sor").href = whatsapp("Merhaba, şu eserler hakkında bilgi almak istiyorum:\n" + secilen.map((u) => "- " + u.ad).join("\n"));
    };
    document.addEventListener("begeni", goster);
    goster();
  }

  /* Workshop tarihleri */
  const tarihler = $("#tarih-liste");
  if (tarihler) {
    const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    const gun = (t) => new Date(t + "T00:00:00");
    const gelen = AYARLAR.workshopTarihleri.filter((t) => gun(t.tarih) >= bugun).sort((a, b) => a.tarih.localeCompare(b.tarih));
    gelen.forEach((t) => {
      const yazi = gun(t.tarih).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + ", " + t.saat;
      const dolu = t.yer === 0;
      tarihler.append(el("li", null,
        el("div", null, el("strong", { metin: yazi }), el("span", { metin: t.konu + (dolu ? ", dolu" : t.yer ? ", " + t.yer + " kişilik yer var" : "") })),
        dolu ? null : el("a", { class: "dugme", href: whatsapp("Merhaba, " + yazi + " tarihli " + t.konu + " workshop'una katılmak istiyorum."), metin: "Yer ayırt" })));
    });
    $("#tarihler").hidden = !gelen.length;
  }

  /* Özel sipariş formu */
  const siparis = $("#siparis-form");
  if (siparis) {
    siparis.addEventListener("submit", (e) => {
      e.preventDefault();
      const tarih = $("#s-tarih").value;
      const satirlar = ["Merhaba, özel sipariş vermek istiyorum.", "Ürün: " + $("#s-tur").value, "Adet: " + $("#s-adet").value, "Fikrim: " + $("#s-fikir").value.trim()];
      if (tarih) satirlar.push("Lazım olduğu tarih: " + new Date(tarih + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }));
      location.href = whatsapp(satirlar.join("\n"));
    });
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

    const begen = $("#begen");
    const begenYaz = (secili) => { begen.setAttribute("aria-pressed", String(secili)); begen.querySelector("span").textContent = secili ? "Beğendiklerimde" : "Beğendiklerime ekle"; };
    begenYaz(begeniler.includes(u.id));
    begen.addEventListener("click", () => begenYaz(begenDegistir(u.id)));

    // Önce ortak kategorisi çok olanlar
    const ortak = (x) => x.kategoriler.filter((k) => u.kategoriler.includes(k)).length;
    const benzer = URUNLER.filter((x) => x !== u && x.durum !== "Satıldı" && ortak(x)).sort((a, b) => ortak(b) - ortak(a)).slice(0, 4);
    if (benzer.length) $("#benzer").append(...benzer.map(kart)); else $("#benzer-bolum").remove();
  }
})();
