<p align="center"><img src="docs/logo.png" alt="OpenGenoX" width="120"></p>

# OpenGenoX

**Türkçe yaz, bilgisayarında yapsın.** OpenGenoX, Windows için bir yapay zekâ ajanı. Dosya düzenler, kod yazıp çalıştırır, tarayıcı kullanır ve yaptığı işi kontrol eder.

### [Windows için indir](https://github.com/codere1q257/OpenGenoX/releases/latest/download/OpenGenoX-Kurulum.exe) · [Tanıtım sitesi](https://codere1q257.github.io/OpenGenoX/)

> Bu bir **deneme sürümüdür**. Yapay zekâ hata yapabilir. Önemli dosyalarının yedeğini al ve ilk denemelerde Tam erişim modunu kullanma.

![OpenGenoX ana ekranı](docs/ekran.png)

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
- **Python:** Yoksa PowerShell kullanır. Excel ve grafik işlerinde Python kurulu olması daha iyi sonuç verir.
- **Kaldırma:** Windows Ayarlar → Uygulamalar → OpenGenoX.

## Hata mı buldun?

Programın sol altındaki **Hata bildir** düğmesine bas. Teknik bilgiyi senin için hazırlar ve buradaki formu dolu açar. Göndermeden önce her satırı görüp silebilirsin; program kendiliğinden hiçbir şey göndermez. Program açılmıyorsa [formu buradan aç](https://github.com/codere1q257/OpenGenoX/issues/new?template=hata.yml).

Bildirimler herkese açıktır. Parola, anahtar ya da kişisel bilgi yazma.

---

OpenGenoX bağımsız bir projedir. Motor olarak açık kaynaklı [OpenCode](https://github.com/sst/opencode) programını kullanır, OpenCode ile ortaklığı yoktur. Programın kaynak kodu için henüz bir lisans seçilmedi. Kullanılan diğer projeler: [ÜÇÜNCÜ TARAFLAR](THIRD-PARTY-NOTICES.md).
