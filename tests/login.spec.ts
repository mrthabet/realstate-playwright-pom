import { test, expect } from '@playwright/test';

test('فتح صفحة تسجيل الدخول والانتقال إلى لوحة التحكم العربية', async ({ page }) => {
  await page.goto('https://company1.realstatecrm-development.dev.alefsoftware.com/en/login');
  await expect(page).toHaveURL(/.*\/en\/login/);

  await page.locator('#email').fill('admin@comp1.com');
  await page.locator('#password').fill('123456789');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/ar\/dashboard/);
});

test('فشل تسجيل الدخول عند إدخال بيانات خاطئة', async ({ page }) => {
  await page.goto('https://company1.realstatecrm-development.dev.alefsoftware.com/en/login');
  await expect(page).toHaveURL(/.*\/en\/login/);

  await page.locator('#email').fill('wrong@example.com');
  await page.locator('#password').fill('WrongPass123!');
  await page.getByRole('button', { name: 'Login' }).click();

 const errorAlert = page.getByRole('alert').or(page.getByText(/credentials|invalid|mismatch/i));
await expect(errorAlert.first()).toBeVisible({ timeout: 10000 });
await expect(page).toHaveURL(/.*\/en\/login/);
});