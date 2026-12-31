/* Ürün hazırlama sayfası: fotoğrafı küçültür, ürün kodunu yazar. Hiçbir yere veri göndermez. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  AYARLAR.kategoriler.forEach((k) => {
    const l = document.createElement("label"), i = document.createElement("input");
    i.type = "checkbox"; i.value = k; l.append(i, " " + k); $("#e-kategori").append(l);
  });
  const kisaAd = (s) => s.toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (h) => ({ "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" })[h]).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  let url;

  $("#e-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const hata = $("#e-hata"); hata.textContent = "";
    const kategoriler = [...document.querySelectorAll("#e-kategori input:checked")].map((i) => i.value);
    if (!kategoriler.length) { hata.textContent = "En az bir kategori seç."; return; }
    const ad = $("#e-ad").value.trim();
    const temel = kisaAd(ad);
    if (!temel) { hata.textContent = "Ürün adında en az bir harf olmalı."; return; }
    let id = temel; for (let n = 2; URUNLER.some((u) => u.id === id); n++) id = temel + "-" + n;

    let blob;
    try {
      const resim = await createImageBitmap($("#e-foto").files[0], { imageOrientation: "from-image" });
      const oran = Math.min(1, 1600 / Math.max(resim.width, resim.height));
      const t = document.createElement("canvas");
      t.width = Math.round(resim.width * oran); t.height = Math.round(resim.height * oran);
      const c = t.getContext("2d"); c.fillStyle = "#FBF7EC"; c.fillRect(0, 0, t.width, t.height); c.drawImage(resim, 0, 0, t.width, t.height);
      blob = await new Promise((ok) => t.toBlob(ok, "image/jpeg", 0.85));
      if (!blob) throw new Error();
    } catch (x) { hata.textContent = "Fotoğraf açılamadı. JPG ya da PNG bir fotoğraf seç."; return; }

    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    $("#e-onizleme").src = url; $("#e-indir").href = url; $("#e-indir").download = id + ".jpg";

    const y = JSON.stringify;
    const bilgi = [["Ölçü", $("#e-olcu").value.trim()], ["Bakım", $("#e-bakim").value.trim()], ["Teslimat", "Kargo ya da atölyeden"]].filter((b) => b[1]);
    $("#e-kod").value = ["  {", "    id: " + y(id) + ",", "    ad: " + y(ad) + ",", "    fiyat: " + Number($("#e-fiyat").value) + ",", "    durum: " + y($("#e-durum").value) + ",",
      "    kategoriler: [" + kategoriler.map((k) => y(k)).join(", ") + "],", "    aciklama: " + y($("#e-aciklama").value.trim().replace(/\s+/g, " ")) + ",",
      "    fotograflar: [{ dosya: " + y("img/" + id + ".jpg") + ", tarif: " + y(ad) + " }],",
      "    bilgiler: { " + bilgi.map((b) => y(b[0]) + ": " + y(b[1])).join(", ") + " }", "  },"].join("\n");
    $("#e-kopyala").textContent = "Kodu kopyala";
    $("#e-sonuc").hidden = false; $("#e-sonuc").scrollIntoView({ block: "start" });
  });
  $("#e-kopyala").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#e-kod").value); } catch (x) { $("#e-kod").select(); document.execCommand("copy"); }
    $("#e-kopyala").textContent = "Kopyalandı";
  });
})();
