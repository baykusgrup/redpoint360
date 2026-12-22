# Redpoint360 – Website

`redpoint360.com` sitesinin 2017 yedeğinden (`backup-2017-09-23-redpoint360.com.rar`) üretilmiş,
statik (framework gerektirmeyen) ve Vercel üzerinde yayınlanabilir modern bir yeniden yapımdır.

İçerik dili Almancadır (orijinal sitenin dili). Marka renkleri logodan alınmıştır: kırmızı / siyah.

## Yapı

```
redpoint360-web/
├── index.html          # Ana sayfa (360° hero, hizmetler, değerler)
├── leistungen.html     # Unsere Dienste (hizmetler + süreç)
├── portfolio.html      # Portfolyö (eski sitedeki proje görselleri)
├── integration.html    # 360° tur entegrasyonu (Google / Website / Facebook)
├── werte.html          # Unsere Werte
├── downloads.html      # Broşür + Prospekt + AGB (PDF)
├── kontakt.html        # İletişim (mailto tabanlı form)
├── impressum.html      # Yasal bilgi (yedeğin Impressum docx'inden)
├── datenschutz.html    # Gizlilik (yedeğin Datenschutzerklärung metninden)
├── vercel.json         # Vercel yapılandırması (statik)
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── img/            # Logo, favicon, portfolyö görselleri
    └── pdf/            # AGB + broşür + prospekt
```

## Yerelde çalıştırma

Build adımı yoktur; herhangi bir statik sunucu yeterlidir:

```sh
npx serve .
# veya
python3 -m http.server 8080
```

## Vercel'e dağıtım

```sh
vercel deploy --prod --yes --token $VERCEL_TOKEN
```

Proje `vercel.json` ile statik olarak servis edilir; framework/build gerekmez.

## Notlar / yapılacaklar

- `impressum.html` içindeki **TODO** yorumunda belirtilen UID / Firmenbuch bilgileri
  gerçek şirket verileriyle doldurulmalıdır (orijinal belge placeholder içeriyordu).
- İletişim formu sunucu gerektirmez: ziyaretçinin e-posta uygulamasını `mailto:` ile açar.
  Gerçek bir form-backend istenirse Formspree benzeri bir servis bağlanabilir
  (bu durumda Datenschutzerklärung güncellenmelidir).
- Alan adı bağlarken: Vercel projesine `redpoint360.com` domain'i eklenmelidir.

## Kaynak

- Yedek arşiv: `backup-2017-09-23-redpoint360.com.rar` (WordPress kurulumu)
- Metinler: `website yazilari/Redpoint websayfasi icin taslak.docx`, `Impressum.docx`
- Görseller: `Gorseller/` ve yedekteki `wp-content/uploads/2017/05/`
