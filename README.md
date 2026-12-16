# Real Estate CRM - Playwright POM Demo

تجربة أوتوميشن لصفحة تسجيل الدخول في نظام Real Estate CRM باستخدام Playwright و TypeScript بنظام Page Object Model (POM).

## هيكل المشروع
- `pages/LoginPage.ts`: تعريف عناصر صفحة تسجيل الدخول ودوال التنفيذ (`goto`, `login`).
- `tests/login-pom.spec.ts`: اختبارات تسجيل الدخول (حالة النجاح وحالة البيانات الخاطئة).

## تشغيل الاختبارات وعرض التقرير
```bash
npx playwright test tests/login-pom.spec.ts --project=chromium --trace on --reporter=html
npx playwright show-report