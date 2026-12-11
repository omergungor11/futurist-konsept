# Futurist-IQ Konsept

Futurist-IQ sitesinin Next.js App Router ile hazırlanmış, masaüstü ve mobil uyumlu konsept yeniden yapımı.

## Çalıştırma

```bash
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır.

Üretim derlemesi için:

```bash
npm run build
npm run start
```

## Sayfalar

- `/` — Ana sayfa ve yetenekler
- `/about` — Hakkında
- `/services` — Hizmetler
- `/showcase` — Örnek işler ve metrikler
- `/insights` — İçgörüler
- `/contact` — İletişim formu

Parçacık arka planı, görünür alana göre çalışan bölüm geçişleri, mobil navigasyon, kart etkileşimleri ve Showcase grafiği yeniden oluşturuldu. İletişim formu şu anda yerel bir arayüzdür; mesajları e-posta veya API üzerinden göndermez.
