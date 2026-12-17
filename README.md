<p align="center"><img src="docs/logo.png" alt="Comet" width="120"></p>

# Comet · OpenGenoX

**Yaz ya da söyle, bilgisayarında yapsın.** Comet, Windows için bir yapay zekâ ajanı. Gereken PowerShell ve Python kodunu kendisi yazar, çalıştırır, hata alırsa başka yol dener ve sonucu kontrol eder.

### [Windows için indir](https://github.com/codere1q257/OpenGenoX/releases/latest/download/OpenGenoX-Kurulum.exe) · [Android için indir](https://codere1q257.github.io/OpenGenoX/telefon/) · [Tanıtım sitesi](https://codere1q257.github.io/OpenGenoX/)

> Bu bir **deneme sürümüdür**. Yapay zekâ hata yapabilir. Önemli dosyalarının yedeğini al ve ilk denemelerde Tam yetki modunu kullanma.

![Comet ana ekranı](docs/ekran.png)

## Kurulum

1. `OpenGenoX-Kurulum.exe` dosyasını indir ve çift tıkla.
2. **Kur** düğmesine bas. Başka program gerekmez, yönetici izni istenmez.
3. İşini yaz.

Dosya dijital imzalı değil, bu yüzden Windows "bilinmeyen yayımcı" uyarısı gösterebilir. Yalnız bu sayfadan indir. Doğrulama kodu (SHA-256) sürüm sayfasında yazıyor:

```powershell
Get-FileHash .\OpenGenoX-Kurulum.exe
```

## Neler yapar?

- "Bilgisayarım neden yavaş? Ölç, nedenini bul, düzelt"
- "Bana sıfırdan oynanabilir bir oyun yap ve aç"
- "Instagram'ıma gir, son mesajlarımı özetle"
- "Bu klasörü türlerine göre düzenle, önce planı göster"

**Hazır aracı yoktur.** Elinde hep açık duran bir PowerShell ve bir Python oturumu vardır; işi kodla çözer.

**Yüzen Comet.** Ekranın köşesinde durur, fareyi izler. Tıkla ve yaz, dosya ya da görsel sürükleyip bırak. `Alt + Space` küçük pencereyi her yerden açar. İş bitince Windows bildirimi gelir. Tam ekran programlarda gizlenir.

![Yüzen Comet](docs/yuzen.png)

**Canlı konuş.** Sesli sohbet; konuşurken iş de yapar. Ücretsiz Google anahtarı bağlarsan Gemini'nin kendi canlı sesiyle konuşur ve istersen ekranını görür.

**Geçici sohbet.** Bilgisayarında kaydedilmeyen sohbet.

**Terminal.** Ayarlar'dan aç, sonra herhangi bir terminalde:

```powershell
comet
```

İçeride `/model`, `/mod`, `/gecici`, `/klasor`, `/kopyala`, `/ekran`. Betikte: `echo metin | comet "bunu özetle"`.

**Telefon uygulaması.** [Comet.apk](https://codere1q257.github.io/OpenGenoX/telefon/) dosyasını Android telefonuna kur, bilgisayarda Ayarlar > Telefon bölümündeki karekodu uygulamadan okut ve bilgisayardan onayla. Telefondan yazar ya da konuşursun, riskli adımları telefondan onaylarsın; ekranı görme, ses, müzik, kilit, kapatma ve dosya yollama da var. Yalnız aynı Wi-Fi'da çalışır, aradaki her şey şifrelidir. Android 8 ve üstü.

## Yapay zekâlar

| Tür | Ne gerekir |
| --- | --- |
| Ücretsiz modeller | Hiçbir şey. Kotası herkesle ortaktır, dolabilir |
| Gemini, ChatGPT, DeepSeek, Qwen hesabın | Bir kez tarayıcıdan giriş. Birden çok Gemini hesabı eklenebilir; seçtiğin hesap kullanılır |
| API anahtarı | Google (ücretsiz), OpenAI, Groq, OpenRouter ve diğerleri |

Kendi hesabını tarayıcı girişiyle kullanmak o hizmetlerin resmî yolu değildir; hesabını kısıtlayabilirler. Instagram için de aynısı geçerlidir.

## Güvenlik ve gizlilik

- Kod çalışmadan önce okunur; silme, ayar, kurulum ve gönderme gibi riskli adımlar sana sorulur. Bu denetim kusursuz değildir.
- Senin adına bir şey göndermeden önce her modda sorar.
- Parola, anahtar ve session ID ayrı bir kutuyla istenir, bilgisayarında şifreli saklanır, yapay zekâya gönderilmez.
- Yazdıkların ve komut çıktıları seçtiğin yapay zekânın hizmetine gider. Ücretsiz hizmetler bunları geliştirme için kullanabilir.

Başkasının hesabına ya da cihazına izinsiz girmeye yardım etmez.

Üçüncü taraf bileşenler: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Sorun mu var? [Hata bildir](https://github.com/codere1q257/OpenGenoX/issues/new/choose).
