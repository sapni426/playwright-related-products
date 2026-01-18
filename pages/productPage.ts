import { Page, Locator } from '@playwright/test';

export class ProductPage {
  page: Page;
  relatedSection: Locator;
  productCards: Locator;
  productTitles: Locator;
  prices: Locator;
  images: Locator;

  constructor(page: Page) {
    this.page = page;
    this.relatedSection = page.locator('h2', { hasText: /similar|related/i });
    this.productCards = page.locator('[data-testid*="item"], li');
    this.productTitles = page.locator('h3');
    this.prices = page.locator('span[class*="price"]');
    this.images = page.locator('img');
  }
}
