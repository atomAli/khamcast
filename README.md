# Khamcast

صفحه معرفی و پادکست پیکسلی [khamcast.com](https://khamcast.com) 🎙🍄 — با فونت Unixel و گرافیک 8-bit.

## ساختار

- `index.html` — صفحه سایت + پخشکننده اپیزودها.
- `cover.jpg` — جلد پادکست (۱۴۰۰×۱۴۰۰، لازم برای اپلیکیشنهای پادگیر).
- `audio/` — فایلهای صوتی اپیزودها (MP3).
- `data/show.json` — اطلاعات کلی پادکست (نام، نویسنده، دستهبندی، ایمیل...).
- `data/episodes.json` — لیست اپیزودها.
- `scripts/generate-feed.mjs` — سازنده فید RSS.
- `feed.xml` — فید نهایی که باید به اپلیکیشنهای پادگیر بدهید: https://khamcast.com/feed.xml

## پنل مدیریت (سادهترین راه)

پنل توسط Routing Middleware محافظت میشود و بدون کلید مخفی، آدرس `/admin/` برگردانده میشود (404). آدرس ورود را فقط نزد خود نگه دارید:

`https://khamcast.com/admin/?key=<KHAMCAST_ADMIN_SECRET>`

مقدار secret در Environment Variables پروژه Vercel به نام `KHAMCAST_ADMIN_SECRET` ذخیره شده است. با باز کردن لینک بالا، کوکی امن HttpOnly تنظیم میشود و کلید از نوار آدرس حذف میشود.

سپس با یک GitHub Personal Access Token (Fine-grained، دسترسی `Contents: Read and write` فقط به مخزن `atomAli/khamcast`) وارد شوید. از آنجا میتوانید:

- اپیزود جدید آپلود کنید (فایل MP3 + عنوان + توضیحات؛ مدتزمانبهصورت خودکار خوانده میشود).
- اپیزودها را از فید حذف کنید.
- تنظیمات نمایش (عنوان، مجری، ایمیل Owner، دستهبندی...) را ویرایش کنید.
- جلد پادکست را عوض کنید.

توکن فقط در localStorage مرورگر ذخیره میشود. هر تغییر مستقیماً به مخزن GitHub commit میشود و Vercel بهطور خودکار دیپلوی میکند.

## اضافه کردن اپیزود بهصورت دستی

1. فایل MP3 را در پوشه `audio/` بذارید، مثلاً `audio/001.mp3`.
2. در `data/episodes.json` یک آبجکت اضافه کنید:

```json
{
  "number": 1,
  "title": "عنوان قسمت",
  "description": "توضیح کوتاه درباره قسمت",
  "pubDate": "2026-12-01T10:00:00+03:30",
  "audioUrl": "https://khamcast.com/audio/001.mp3",
  "bytes": 12345678,
  "duration": "28:45"
}
```

`bytes` حجم فایل به بایت است:

```bash
stat -f '%z' audio/001.mp3
```

3. فید را بسازید و دیپلوی کنید:

```bash
npm run build
git add . && git commit -m "Add episode 1" && git push
```

هر push به `main` توسط Vercel دیپلوی میشود و `feed.xml` هم بهروز میشود.

## نکات مهم

- فایل صوتی حتماً با HTTPS و آدرس دائمی در دسترس باشد و از `Range` requests پشتیبانی کند (Vercel این را انجام میدهد).
- قبل از ارسال به اپ استورها، اپیزود «نمونه» را از `data/episodes.json` حذف کنید.
- فید را با ابزارهایی مثل Podbase / Cast Feed Validator بررسی کنید، سپس در Apple Podcasts Connect، Spotify for Creators و Podcast Index ثبت کنید.

## توسعه محلی

```bash
npm run build
python3 -m http.server 8000
# http://localhost:8000
```
