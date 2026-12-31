# Büşra Özdoğan Ceramic Studio sitesi

Kurulum gerektirmeyen, GitHub Pages'te doğrudan çalışan bir site. Satış WhatsApp üzerinden yapılır.

## GitHub'a yükleme

1. Zip dosyasını bilgisayarda açın.
2. GitHub'da **New repository** ile **Public** bir depo oluşturun (örneğin `seramik`).
3. **uploading an existing file** bağlantısına tıklayın.
4. `seramik-sitesi` klasörünün **içindekilerin hepsini** sürükleyip bırakın. Zip'i ya da klasörün kendisini değil: `index.html` deponun en üstünde durmalı.
5. **Commit changes** düğmesine basın.
6. **Settings > Pages** bölümünde Branch olarak `main` ve `/ (root)` seçip **Save** deyin.
7. Birkaç dakika sonra site `https://KULLANICI-ADI.github.io/seramik/` adresinde açılır.

## Siteyi duyurmadan önce

- [ ] `js/urunler.js`: fiyatlar, ölçüler ve bakım bilgileri örnek, gerçekleriyle değiştirin.
- [ ] `workshop.html`: süre, kişi sayısı, ücret ve teslim süresi örnek.
- [ ] `index.html`: çalışma saatleri örnek (Salı–Pazar, 11.00–19.00).
- [ ] `index.html`: kargo ücreti (150 TL), ücretsiz kargo sınırı (3.000 TL), süre (3 iş günü) ve kırılma durumunda değişim ya da iade örnek. Yayında bunlar müşteriye verilmiş söz sayılır.
- [ ] `ozel-siparis.html`: 3 haftalık süre örnek.
- [ ] WhatsApp numarasını deneyin.
- [ ] `img` klasöründeki fotoğrafları asıllarıyla değiştirin (aynı dosya adıyla yüklemek yeterli).
- [ ] Bağlantı paylaşılınca görsel çıkması için sayfalardaki `og:image` satırına tam adresi yazın: `https://.../img/paylasim.jpg`
- [ ] Hepsi bitince `js/urunler.js` içinde `hazirlik: true` değerini `false` yapın. Üstteki şerit kalkar ve site Google'a açılır.

## Ürün ekleme, fiyat değiştirme

Hepsi `js/urunler.js` dosyasında. GitHub'da dosyayı açın, kalem simgesine basın, değiştirin ve **Commit changes** deyin.

- **Fiyat:** `fiyat: 1650` satırındaki sayıyı nokta koymadan değiştirin. Fiyat yerine "Fiyat sorun" yazsın isterseniz `fiyat: "Fiyat sorun"` yazın.
- **Satıldı:** `durum: "Satıldı"` yapın. Eser silinmez, düğme "Benzerini WhatsApp'tan sor" olur.
- **Yeni ürün:** fotoğrafı `img` klasörüne yükleyin, var olan bir `{ ... },` bloğunu kopyalayıp bilgilerini değiştirin.
- **Raf:** ana sayfadaki rafta duran parçalar aynı dosyanın üstündeki `raf` listesindedir.

Site boş görünürse son değişiklikte bir virgül ya da tırnak eksiktir. GitHub'da **History** bölümünden eski haline bakabilirsiniz.

- **Kolay yol:** yayındaki sitede `urun-ekle.html` sayfasını açın. Fotoğrafı küçültür ve ürün kodunu sizin için yazar. Sayfa menüde görünmez.

## Diğer ayarlar (`js/urunler.js` dosyasının üst kısmı)

- **baslik:** ana sayfanın büyük başlığı.
- **workshopTarihleri:** tarih ekleyince workshop sayfasında "Yaklaşan tarihler" bölümü açılır.
- **yorumlar:** müşteriler `yorum-yaz.html` sayfasından puan ve yorumunu WhatsApp'a gönderir. "Sitede yayımlanabilir" diyenleri buraya ekleyin, ortalama puan kendiliğinden hesaplanır. Yalnızca gerçek yorumları, olduğu gibi ekleyin.
- **Kargo soruları:** `index.html` içinde "Eline nasıl ulaşır?" bölümünde.

- **ornekYorumlar:** taslak için örnek yorumlar. `hazirlik: false` olunca ya da ilk gerçek yorum eklenince kendiliğinden kalkar.

## Yazı tipleri

Caveat ve Figtree, SIL Open Font License 1.1 ile dağıtılır (`fonts` klasöründeki lisans dosyaları).
