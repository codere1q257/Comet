<p align="center"><img src="docs/logo.png" alt="OpenGenoX" width="120"></p>

# OpenGenoX

**Türkçe yaz, bilgisayarında yapsın.** OpenGenoX, Windows için bir yapay zekâ ajanı. Dosya düzenler, kod yazıp çalıştırır, tarayıcı kullanır ve yaptığı işi kontrol eder.

### [Windows için indir](https://github.com/codere1q257/OpenGenoX/releases/latest/download/OpenGenoX-Kurulum.exe) · [Tanıtım sitesi](https://codere1q257.github.io/OpenGenoX/)

> Bu bir **deneme sürümüdür**. Yapay zekâ hata yapabilir. Önemli dosyalarının yedeğini al ve ilk denemelerde Tam erişim modunu kullanma.

![OpenGenoX ana ekranı](docs/ekran.png)

![Siber güvenlik ajanı](docs/siber.png)

## Kurulum

1. `OpenGenoX-Kurulum.exe` dosyasını indir ve çift tıkla.
2. **Kur** düğmesine bas. Node.js ya da başka bir program gerekmez, yönetici izni istenmez.
3. Açılan ekranda istersen ücretsiz Google anahtarını bağla, istersen hemen başla.

Dosya dijital imzalı değil, bu yüzden Windows "bilinmeyen yayımcı" uyarısı gösterebilir. Dosyayı yalnız bu sayfadan indir. Doğrulama kodu (SHA-256) sürüm sayfasında yazıyor; kendi dosyanla karşılaştırmak için:

```powershell
Get-FileHash .\OpenGenoX-Kurulum.exe
```

## Neler yapar?

- "Bu klasördeki resimleri ayrı klasöre taşı"
- "hesap.py hata veriyor, bul, düzelt ve çalıştırıp doğrula"
- "satis.csv dosyasından Excel raporu çıkar"

**Siber güvenlik ajanı:** üstteki düğmeyi kaydır, siyah arayüzlü ayrı bir ajana geç. Şüpheli dosyayı, sahte mesajı, ağını, tarayıcı eklentilerini ve kodundaki açıkları inceler; sonucu ikonlu ekranlarla gösterir. Sohbetleri ayrıdır. Savunma ve öğrenme içindir, başkasının hesabına ya da cihazına izinsiz girmeye yardım etmez.

Siber ajanın **Tarama** ekranı bilgisayarının 15 ayarına bakar (virüs koruması, güvenlik duvarı, açık kapılar, açılış programları gibi) ve düzeltmek için yardım eder. Tarama hiçbir şeyi değiştirmez ve virüs programının yerine geçmez.

**Telefondan görev ver:** **Telefon** ekranından bağla, karekodu okut, dışarıdayken yaz. Bilgisayarın açıksa işi yapar, sonucu telefonuna yollar. GitHub hesabındaki gizli bir depo üzerinden çalışır, ücretsizdir.

**Yaptığını yayınla:** "Bu oyunu internette yayınla" de; onaylarsan herkesin açabileceği bir bağlantı verir. Bunun için de GitHub hesabı gerekir.

**Resimli ekranlar ve ses:** Yanıtlar resimli ekranlarla gelir, sıradaki adımı tıklayıp seçersin. Hoparlör düğmesi yanıtları sesli okur, mikrofonla konuşarak görev verirsin.

**İnceleme dosyası gibi güvenlik ekranları:** Fotoğraf, video, kendin denediğin atölyeler ve mini sınav. Video, oynat düğmesine basınca YouTube'dan gelir.

**Instagram:** Siber bölümden kendi hesabını bağlayıp mesajlarını okuyabilir ve cevaplayabilirsin. Resmî olmayan bir yöntemdir; Instagram hesabını kısıtlayabilir. Ajan mesaj göndermeden önce her seferinde sorar.

**Harita ve grafik:** Gezi sorularında gerçek harita, sayılarda grafik çıkar. Araç çalışırken ne yaptığını küçük resimli sahnelerle görürsün.

**Terminalden kullan:** Ayarlar'dan aç, sonra `genox "bu klasörde ne var?"` yaz.

**Ayarlar:** Renk, yazı boyutu, ses, hesaplar ve sınır dolunca ne olacağı tek ekranda.

Kutunun altından yapay zekâyı kendin seçebilir ya da seçimi ona bırakabilirsin.

## Ne kadar serbest?

| Mod | Ne yapar |
| --- | --- |
| Plan | Yalnız okur ve plan yazar |
| Titiz | Her işlemden önce sorar |
| Normal | İşi yapar; algıladığı silme ve kapatma işlemlerinde sorar |
| Tam erişim | Silme dâhil sormaz; kapatmadan önce yine sorar |

## Bilmen gerekenler

- **Kota:** Hazır ücretsiz modeller ortak bir kota kullanır ve dolabilir. Kendi ücretsiz Google anahtarınla kendi sınırını kullanırsın.
- **Gizlilik:** İsteğin ve gereken dosya içerikleri seçilen yapay zekâ hizmetine gider. Ücretsiz hizmetler bunları geliştirme için kullanabilir. Parola ya da gizli belge paylaşma.
- **Resim ve harita:** Fotoğraf için konunun adı Wikipedia ve Openverse'e, harita için yer adı OpenStreetMap'e gidebilir. Hepsi Ayarlar'dan kapanır.
- **Mikrofon:** Konuşman yazıya çevrilirken tarayıcının ses hizmetine (Google ya da Microsoft) gider.
- **Telefon bağlantısı:** GitHub hesabına girebilen kişi bilgisayarına görev verebilir. İki adımlı doğrulamayı aç.
- **Python:** Yoksa PowerShell kullanır. Excel ve grafik işlerinde Python kurulu olması daha iyi sonuç verir.
- **Güncelleme:** Program yeni sürümü GitHub'dan denetler. Yeni sürüm varsa sol altta bir düğme çıkar; basmadan hiçbir şey indirilmez. Görevlerin ve bağladığın hesaplar kalır.
- **Kaldırma:** Windows Ayarlar → Uygulamalar → OpenGenoX.

## Hata mı buldun?

Programın sol altındaki **Hata bildir** düğmesine bas. Teknik bilgiyi senin için hazırlar ve buradaki formu dolu açar. Göndermeden önce her satırı görüp silebilirsin; program kendiliğinden hiçbir şey göndermez. Program açılmıyorsa [formu buradan aç](https://github.com/codere1q257/OpenGenoX/issues/new?template=hata.yml).

Bildirimler herkese açıktır. Parola, anahtar ya da kişisel bilgi yazma.

---

OpenGenoX bağımsız bir projedir. Motor olarak açık kaynaklı [OpenCode](https://github.com/sst/opencode) programını kullanır, OpenCode ile ortaklığı yoktur. Programın kaynak kodu için henüz bir lisans seçilmedi. Kullanılan diğer projeler: [ÜÇÜNCÜ TARAFLAR](THIRD-PARTY-NOTICES.md).
