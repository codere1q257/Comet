# Üçüncü taraf bildirimleri

OpenGenoX bağımsız bir projedir; OpenCode ile bağlantılı ya da onun tarafından onaylanmış değildir.

## OpenCode

Kaynak: https://github.com/sst/opencode (commit 8ee343a)

Ana motor olarak kullanıcının kurduğu `opencode-ai` programı ayrı bir süreç olarak çalıştırılır; program OpenGenoX ile dağıtılmaz.

Uyarlanan bölümler:

- `lib/team.js`: işin bitip bitmediğini kanıta göre değerlendiren denetçi istemi
- `lib/tool-output.js`: uzun çıktının tamamını diske alıp modele baş ve sonunu verme yöntemi
- `lib/prompts.js`: çalışma ilkelerinin bir bölümü

```
MIT License

Copyright (c) 2025 opencode

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Kurulum dosyasıyla gelenler

- **Node.js** (MIT ve bileşenlerinin lisansları, Copyright Node.js contributors): `calisma/node.exe`, değiştirilmemiş resmî sürüm. https://github.com/nodejs/node/blob/main/LICENSE
- **OpenCode** (MIT): `node_modules/opencode-ai`, değiştirilmemiş sürüm; lisans metni yanındadır. OpenGenoX, OpenCode'un resmî ürünü değildir. https://github.com/sst/opencode

## İkonlar ve resimler

- **Lucide** (ISC, Copyright (c) 2026 Lucide Icons and Contributors): `public/ikon.js` içindeki arayüz ikonları. https://lucide.dev/license
- **Simple Icons** (CC0 1.0): `public/icons.js` içindeki hizmet işaretleri. Markalar sahiplerine aittir; yalnız hangi hizmetin çalıştığını gösterir.
- **Fluent Emoji** (MIT, Copyright (c) Microsoft Corporation): `public/img` içindeki 3D resimler. https://github.com/microsoft/fluentui-emoji
- **Pollinations** (MIT): yalnız çevrim içi hizmeti kullanılır, kodu eklenmemiştir. https://github.com/pollinations/pollinations

ISC izni: Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies. THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

## Çevrim içi ücretsiz hizmetler

Kodları eklenmemiştir, yalnız herkese açık adresleri kullanılır: FLUX.1 schnell (Black Forest Labs, Apache 2.0; Hugging Face alanı),
Open-Meteo (CC BY 4.0), ExchangeRate-API, USGS, Nager.Date, Vikipedi (CC BY-SA 4.0), TheMealDB, Open Library, Radio Browser, Openverse.

## qrcode-generator 2.0.4 (public/qr.js)

Copyright (c) 2009 Kazuhiko Arase. MIT License. https://github.com/kazuhikoarase/qrcode-generator

The word "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.

## OpenStreetMap

Map data and tiles © OpenStreetMap contributors, Open Database License (ODbL). https://www.openstreetmap.org/copyright
Place search: Nominatim and Photon (komoot), both based on OpenStreetMap data.

## instagrapi

MIT License. Yalnız Instagram bağlanırsa kullanıcının bilgisayarına PyPI'den kurulur; pakette bulunmaz. https://github.com/subzeroid/instagrapi

## Supertonic 3

Kaynak: https://huggingface.co/Supertone/supertonic-3 (OpenRAIL-M lisansı)

Doğal ses isteğe bağlıdır. Kullanıcı istediğinde kendi bilgisayarına indirilir; OpenGenoX ile dağıtılmaz.

## ZXing

Apache License 2.0. Android uygulamasında QR kodu okur. Copyright ZXing authors. https://github.com/zxing/zxing
Lisans metni: https://www.apache.org/licenses/LICENSE-2.0

## Python

Python Software Foundation License. Comet ile birlikte gelir, kullanıcı klasörüne kopyalanır. Copyright Python Software Foundation. https://docs.python.org/3/license.html

## Hermes Agent

Kaynak: https://github.com/NousResearch/hermes-agent (commit ed5af24)

Comet'in ajan motoru olarak kullanılır. Program ilk açılışta bu sabit sürümün kaynak arşivini indirip kullanıcının bilgisayarına kurar; kod değiştirilmeden ayrı bir süreç olarak çalıştırılır. Comet, model olarak kendi Gemini bağlantısını bu motora yerel bir uçtan sunar.

```
MIT License

Copyright (c) 2025 Nous Research

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

Third-Party Credentials and Fork Notice

Open-source forks and redistributions of Hermes Agent need their own Google
Cloud OAuth client and must not reuse Nous Research's Google Cloud OAuth Client
ID. A fork's or redistribution's own OAuth client will not get Connect with
Gemini access unless it is approved by Google. The MIT License above applies to
the software source code and does not grant permission to reuse Nous Research's
registered client credentials.
```
