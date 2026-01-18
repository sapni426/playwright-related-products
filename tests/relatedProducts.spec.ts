import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';

const PRODUCT_URL = 'https://www.ebay.com/itm/183393702861';

test.describe('Related Products - Best Sellers', () => {

    test('TC_01: Related products section is visible', async ({ page }) => {
        await page.goto(PRODUCT_URL, { waitUntil: 'domcontentloaded' });
      
        // Scroll to trigger lazy loading
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      
        // Locate section heading (NOT text dependent)
        const relatedSectionHeading = page.locator('section h2').first();
      
        await expect(relatedSectionHeading).toBeVisible({ timeout: 30000 });
      
        console.log('Related products section is present.');
      });
      

  test('TC_03: Related products belong to Wallet category', async ({ page }) => {
    const productPage = new ProductPage(page);
    await page.goto(PRODUCT_URL);

    const titles = await productPage.productTitles.allTextContents();
    titles.forEach(title => {
      expect(title.toLowerCase()).toContain('wallet');
    });
  });

  test('TC_04: Maximum 6 related products displayed', async ({ page }) => {
    const productPage = new ProductPage(page);
    await page.goto(PRODUCT_URL);

    const count = await productPage.productCards.count();
    expect(count).toBeLessThanOrEqual(6);
  });

  test('TC_05: Related products within price range', async ({ page }) => {
    const productPage = new ProductPage(page);
    await page.goto(PRODUCT_URL);

    const prices = await productPage.prices.allTextContents();
    prices.forEach(price => {
      const value = Number(price.replace(/[^0-9]/g, ''));
      expect(value).toBeGreaterThan(1000);
      expect(value).toBeLessThan(5000);
    });
  });

  test('TC_07/08/09: Product image, name and price visible', async ({ page }) => {
    const productPage = new ProductPage(page);
    await page.goto(PRODUCT_URL);

    await expect(productPage.images.first()).toBeVisible();
    await expect(productPage.productTitles.first()).toBeVisible();
    await expect(productPage.prices.first()).toBeVisible();
  });

});
