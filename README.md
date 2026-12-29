# Riwayati Arabic Plugins — مستودع رواياتي العربي

مستودع مصادر عربية لتطبيق **رواياتي (Riwayati)** — يجمع مواقع الروايات العربية (اللايت نوفل، الويب نوفل، والروايات الكلاسيكية المجانية) في رابط واحد مستضاف بالكامل على GitHub.

## رابط المستودع للإضافة داخل التطبيق

أضف هذا الرابط في **رواياتي → تصفح → المستودعات (Repositories)**:

```
https://raw.githubusercontent.com/ITzAkai/riwayati-plugins/main/plugins.min.json
```

## كتالوج كتب PDF (`books.min.json`)

يدعم تطبيق **رواياتي (`v0.0.15+`)** داخل **المزيد → مكتبة PDF → استكشاف** ملف كتالوج JSON خاص بكتب PDF المباشرة (مع إمكانية إضافة روابط JSON مخصصة أخرى من زر الربط أعلى الشاشة):

```
https://raw.githubusercontent.com/ITzAkai/riwayati-plugins/main/books.min.json
```

تنسيق كل كتاب داخل `books.min.json`:
```json
{
  "id": "unique-id",
  "title": "عنوان الكتاب",
  "author": "اسم المؤلف",
  "coverUrl": "https://.../cover.jpg",
  "pdfUrl": "https://.../book.pdf",
  "sizeMB": 9.1,
  "source": "archive.org",
  "lang": "ar",
  "genres": ["رواية", "تاريخي"],
  "summary": "نبذة قصيرة"
}
```

يضم الكتالوج الافتراضي **12 عملاً أدبياً وكلاسيكياً عربياً مجانياً (ملكية عامة)** مع روابط تحميل PDF مباشرة وأغلفة.

---

## المصادر المضمّنة (18 مصدراً)

### 1) مصادر جديدة ومخصصة
| الاسم | الرابط | الإصدار | ملاحظة |
|---|---|---|---|
| **JLNovels** | https://jlnovels.com/ | 1.0.0 | روايات خفيفة يابانية (موشوكو تينسي، ري زيرو، فرييرن، وغيرها) عبر WordPress REST API |
| **Linovels (مملكة الروايات)** | https://linovels.com/ | 1.0.0 | تصفح وبحث وقوائم فصول (الفصول التي ترجع `403` أو المقفلة بالعملات تُفتح عبر WebView داخل التطبيق) |
| **ويكي مصدر العربي** | https://ar.wikisource.org/ | 1.0.0 | كتب وروايات عربية ومترجمة مجانية قانونياً (ملكية عامة، بدون إعلانات) |
| **Riwyat (`riwyat.com`)** | https://riwyat.com/ | 1.0.0 | الدومين الأصلي لموقع فضاء الروايات |

### 2) مصادر الروايات العربية الشغالة
| الاسم | الرابط | الإصدار | ملاحظة |
|---|---|---|---|
| **Kol Novel (ملوك الروايات)** | https://kolnovel.com/ | 1.3.0 | النسخة المعدّلة من `ITzAkai/lnreader-kolnovel` (ملاحظة: الموقع يضم متجر عملات لبعض الفصول المتقدمة) |
| **Riwyat (`cenele.com`)** | https://cenele.com/ | 2.5.1 | شغال ومجاني |
| **Sunovels (شمس الروايات)** | https://sunovels.com/ | 1.0.2 | شغال ومجاني |
| **Rewayat Club (نادي الروايات)** | https://rewayat.club/ | 1.0.4 | شغال ومجاني |
| **روايات فانز** | https://rewayatfans.com/ | 4.2.0 | شغال ومجاني |
| **روايه فانز** | https://rewayahfans.net/ | 1.0.0 | شغال ومجاني |
| **Seanovel (بحر الروايات)** | https://seanovel.org/ | 1.2.0 | شغال ومجاني |
| **مملكة الروايات (MKNov)** | https://mknov.com/ | 1.0.0 | شغال ومجاني |
| **مكتبة الخيال (MTLArabic)** | https://mtlarabic.com/ | 1.0.1 | شغال ومجاني |
| **EightysixAR (رواية 86)** | https://eightysixar.blogspot.com/ | 1.0.1 | شغال ومجاني |

### 3) مصادر أُضيفت بناءً على الطلب (قد تحتاج فتحها عبر WebView داخل التطبيق)
| الاسم | الرابط | الإصدار | ملاحظة |
|---|---|---|---|
| **ArNovel** | https://ar-no.com/ | 2.5.0 | قد يختلف الوصول حسب الدولة/الشبكة |
| **Galaxy Novels** | https://galaxynovels.com/ | 1.1.2 | محمي بـ Cloudflare — استخدم WebView عند الحاجة |
| **Novels Paradise** | https://novelsparadise.site/ | 1.2.12 | محمي بـ Cloudflare — استخدم WebView عند الحاجة |
| **AzoraFly (Novels)** | https://azorafly.com/ | 1.0.0 | قسم الروايات |

---

## مواقع لم تُحوَّل بعد إلى Plugin (بشفافية)

- **https://www.safahat.org/** — محمي بـ `403 Forbidden`.
- **https://riwayatarab.com/** — تطبيق Next.js بدون API عام ظاهر للروايات.
- **https://realmnovel.com/** — واجهة SPA بدون API عام ظاهر.
- **https://beebookslibrary.com/** — تطبيق React SPA بدون API عام ظاهر.
- **https://kutubmaktaba.com/** — مكتبة ملفات **PDF** وليس فصول HTML (تطبيق رواياتي مخصص لقراءة فصول HTML و EPUB).

## ملاحظة حول الكتب التجارية المحمية (مثل هاري بوتر، سيد الخواتم، أغنية الجليد والنار)

هذا المستودع لا يتضمن سكرابر لمواقع تنشر كتباً تجارية محمية بحقوق النشر. لقراءة هذه الكتب داخل **رواياتي** بشكل قانوني، يمكنك استيراد ملفات **EPUB** التي تملكها مباشرة إلى المكتبة المحلية داخل التطبيق مع دعم القراءة الصوتية (TTS).

---

Maintained by [ITzAkai](https://github.com/ITzAkai)
