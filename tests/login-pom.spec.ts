import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('@regression تسجيل الدخول بنجاح باستخدام POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await expect(page).toHaveURL(/.*\/en\/login/);

  await loginPage.login('admin@comp1.com', '123456789');

  await expect(page).toHaveURL(/\/(ar|en)\/dashboard/, { timeout: 15000 });
});

test('@regression فشل تسجيل الدخول عند إدخال بيانات خاطئة باستخدام POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await expect(page).toHaveURL(/.*\/en\/login/);

  await loginPage.login('wrong@example.com', 'WrongPass123!');

  const errorLocator = loginPage.errorMessage
    .or(page.getByRole('alert'))
    .or(page.getByText(/credentials|invalid|mismatch/i));

  await expect(errorLocator.first()).toBeVisible({ timeout: 10000 });
  await expect(page).toHaveURL(/.*\/en\/login/);
});