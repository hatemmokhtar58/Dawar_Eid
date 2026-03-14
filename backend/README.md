# Dawar Backend (Laravel)

نظام إدارة كوبونات الضيافة - دوار السعادة

## المتطلبات
- PHP >= 8.2
- Composer
- MySQL

## التثبيت

```bash
# 1. ادخل مجلد الباك اند
cd d:\HWZN_Work\Dawar\backend

# 2. ثبّت الحزم
composer install

# 3. انسخ ملف البيئة
copy .env.example .env

# 4. أنشئ مفتاح التطبيق
php artisan key:generate

# 5. عدّل .env وضع بيانات قاعدة البيانات (DB_DATABASE, DB_USERNAME, DB_PASSWORD)

# 6. شغّل الميجريشن والـ seeder
php artisan migrate --seed

# 7. شغّل السيرفر
php artisan serve
```

## حسابات البداية (بعد seed)
| المستخدم | كلمة المرور | الدور |
|---|---|---|
| admin | admin@123 | مشرف عام |
| dawar_alolaya | dawar@123 | كاشير دوار (فرع العليا) |
| cafe_nakhba | cafe@123 | كاشير مقهى (نخبة - الروضة) |

## API Base URL
```
http://localhost:8000/api
```

## Endpoints الأساسية

| Method | URL | الوصف |
|---|---|---|
| POST | /api/login | تسجيل دخول |
| POST | /api/logout | تسجيل خروج |
| GET | /api/dashboard | إحصائيات الداشبورد |
| GET | /api/branches | فروع دوار |
| POST | /api/branches | إضافة فرع |
| GET | /api/cafes | فروع المقاهي |
| POST | /api/cafes | إضافة مقهى |
| GET | /api/cafe-brands | العلامات التجارية |
| GET | /api/distribution | التوزيع الحالي |
| POST | /api/distribution | تحديث التوزيع |
| GET | /api/logs | سجل الكوبونات |
| GET | /api/logs/search?phone=05X | البحث بالجوال |
| POST | /api/dawar/send-coupon | إرسال كوبون (كاشير دوار) |
| POST | /api/cafe/check-coupon | التحقق من كوبون (كاشير مقهى) |
| POST | /api/cafe/redeem-coupon | استبدال كوبون (كاشير مقهى) |

## Authentication
تُستخدم Bearer Tokens عبر Laravel Sanctum. أرسل التوكن في header:
```
Authorization: Bearer {token}
```
