# Playwright Automation Framework – eBay Related Products

This project automates the validation of the "Related Products / Similar Items" section on an eBay product detail page. It ensures related products are correctly displayed, belong to the same category, are within the expected price range, and follow business rules like best-seller relevance.

---

## Project Structure

playwright-related-products/
├── pages/                # Page objects
│   └── productPage.ts
├── tests/                # Test scripts
│   └── relatedProducts.spec.ts
├── playwright.config.ts  # Playwright configuration
├── package.json
├── README.md
└── test-results/         # HTML reports

---

## Tools & Technologies

- **Playwright** – Automation framework  
- **TypeScript** – Programming language  
- **Node.js** – Runtime environment  
- **Browsers** – Chromium, Firefox, WebKit  
- **HTML Reports** – Visual test reports for results  

---

## Automated Test Cases

**TC_01 – Verify related products section is visible**  
- **Locator / Script:** `section h2 → first()`  
- **Priority:** High  

**TC_03 – Verify related products belong to Wallet category**  
- **Locator / Script:** `productPage.productTitles.allTextContents()`  
- **Priority:** High  

**TC_04 – Verify maximum 6 related products displayed**  
- **Locator / Script:** `productPage.productCards.count()`  
- **Priority:** High  

**TC_05 – Verify related products are within price range**  
- **Locator / Script:** `productPage.prices.allTextContents()` → parse numbers  
- **Priority:** High  

**TC_07 – Verify product image visibility**  
- **Locator / Script:** `productPage.images.first()`  
- **Priority:** Medium  

**TC_08 – Verify product name display**  
- **Locator / Script:** `productPage.productTitles.first()`  
- **Priority:** Low  

**TC_09 – Verify product price display**  
- **Locator / Script:** `productPage.prices.first()`  
- **Priority:** High  

> - TC_07, TC_08, and TC_09 are combined in a single test for efficiency, but each element (image, name, price) is validated individually.  
> - Locators are designed to handle **dynamic content and lazy loading** on eBay product pages.  
> - Scroll and timeout handling ensures that elements are visible before assertions are executed.  
> - Tests are executed across **Chromium, Firefox, and WebKit** to ensure cross-browser consistency.  

---

## How to Set Up & Run Tests

### 1. Install Dependencies
npm install
npx playwright install

### 2. Run all tests
npx playwright test

### 3. Run tests in a specific browser
npx playwright test --project=chromium

### 4.View HTML report
npx playwright show-report

---

## Screenshots / Example Test Results
<img width="1918" height="963" alt="image" src="https://github.com/user-attachments/assets/a998e379-8fa3-4562-84f4-037eb9dd3807" />
<img width="1918" height="962" alt="image" src="https://github.com/user-attachments/assets/97f0ba23-9a9e-4133-ac1f-9ea4b2a8e666" />

---

> **Notes:** 
> - Some elements require scrolling due to lazy loading on eBay pages.
> - Use --headed to run tests in visible mode for debugging.
> - Timeouts are set to handle network latency and slow element rendering.
> - Only TC_01, TC_03, TC_04, TC_05, TC_07/08/09 are automated. Other TCs (like mobile view, SLA checks, API failures, negative scenarios) are planned for future automation.
