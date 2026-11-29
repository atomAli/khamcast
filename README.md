# Khamcast

صفحه معرفی/خوشآمدگویی دامنه [khamcast.com](https://khamcast.com).

## ساختار

- `index.html` — تمام صفحه (HTML + CSS + JS) بدون وابستگی خارجی.
- دیپلوی production از طریق Vercel و متصل به همین مخزن GitHub (`main`).

## توسعه محلی

فایل `index.html` را مستقیماً در مرورگر باز کنید یا با یه سرور ساده:

```bash
python3 -m http.server 8000
# سپس http://localhost:8000
```

## دیپلوی

هر push به شاخه `main` بهطور خودکار توسط Vercel دیپلوی میشود.

برای دیپلوی دستی:

```bash
vercel --prod
```
