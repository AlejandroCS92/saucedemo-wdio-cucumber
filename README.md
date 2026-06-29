# SauceDemo — WebdriverIO + Cucumber BDD

Automated end-to-end test suite for [https://www.saucedemo.com](https://www.saucedemo.com) built with **WebdriverIO v8** and **Cucumber/BDD** (.feature files with Given-When-Then).

---

## Task Description (EPAM Practical Task)

**"Dynamic Content" Flow**  
Focus: Dynamic interaction and verifying specific product details.  
Launch URL: https://www.saucedemo.com

**UC-1 Product Details Verification:**
- Login with standard_user.
- Click on a product title (parametrize this, e.g., "Sauce Labs Fleece Jacket") to go to the Product Details Page.
- Validate that the Price and Description on the Details Page match the data from the Inventory Page.
- Add the item to the cart from the Details Page.

**UC-2 Footer & Social Links:**
- Scroll to the footer.
- Verify that the Twitter, Facebook, and LinkedIn links exist.
- (Bonus) Verify that clicking a social link opens the correct URL.

**Technical Requirements:**
- Tool: WebDriverIO
- Browsers: Edge, Firefox (Run in Parallel)
- Pattern: Page Object Model (POM)
- Locators: Mix of CSS and XPath
- Logging: Custom logger that tracks which product is being verified
- Documentation: README explaining how to run the tests

---

## Project Structure

```
saucedemo-wdio/
├── features/
│   ├── uc1.product.details.feature   # UC-1 BDD scenarios (Scenario Outline — parametrized)
│   └── uc2.footer.links.feature      # UC-2 BDD scenarios + @bonus URL check
├── step-definitions/
│   ├── hooks.js                      # After hook: clears localStorage between scenarios
│   ├── uc1.steps.js                  # Step definitions for UC-1
│   └── uc2.steps.js                  # Step definitions for UC-2
├── pageobjects/
│   ├── base.page.js                  # Base page with open() helper
│   ├── login.page.js                 # Login page (CSS selectors)
│   ├── inventory.page.js             # Inventory page (XPath + CSS mix)
│   ├── product.detail.page.js        # Product detail page (CSS + XPath)
│   └── footer.page.js                # Footer page (CSS data-test + XPath)
├── utils/
│   └── logger.js                     # Custom coloured console logger
├── drivers/                          # msedgedriver binary (git-ignored, see setup below)
├── wdio.conf.js                      # WDIO config — Firefox + Edge parallel, env-switchable
├── package.json
└── README.md
```

---

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | ≥ 18 |
| npm | ≥ 8 |
| Mozilla Firefox | ≥ 100 |
| Microsoft Edge | ≥ 100 |

### Install browsers (macOS)

```bash
brew install --cask firefox
brew install --cask microsoft-edge
```

---

## Installation

```bash
git clone <your-repo-url>
cd saucedemo-wdio
npm install
```

### Edge WebDriver setup (one-time)

The Edge WebDriver binary must be downloaded manually because Microsoft's legacy CDN (`msedgedriver.azureedge.net`) has been decommissioned. Download it from the **new CDN** and place it in `./drivers/`:

```bash
# macOS Apple Silicon (M1/M2/M3)
mkdir -p drivers
curl -L "https://msedgedriver.microsoft.com/$(cat /Applications/Microsoft\ Edge.app/Contents/Frameworks/Microsoft\ Edge\ Framework.framework/Versions/Current/Resources/VERSION)/edgedriver_mac64_m1.zip" \
     -o /tmp/edgedriver.zip && unzip /tmp/edgedriver.zip msedgedriver -d drivers/
chmod +x drivers/msedgedriver

# macOS Intel
mkdir -p drivers
curl -L "https://msedgedriver.microsoft.com/$(cat /Applications/Microsoft\ Edge.app/Contents/Frameworks/Microsoft\ Edge\ Framework.framework/Versions/Current/Resources/VERSION)/edgedriver_mac64.zip" \
     -o /tmp/edgedriver.zip && unzip /tmp/edgedriver.zip msedgedriver -d drivers/
chmod +x drivers/msedgedriver
```

> The `drivers/` folder is git-ignored. Each developer runs this once after cloning.

---

## Running the Tests

### Full run — Firefox + Edge in parallel (EPAM requirement)

```bash
npm test
```

### Single browser

```bash
npm run test:firefox   # Firefox only
npm run test:edge      # Edge only
```

---

## Locator Strategy

The project demonstrates both **CSS** and **XPath** selectors as required:

| File | Selector type | Example |
|---|---|---|
| `login.page.js` | CSS | `$('#user-name')`, `$('#login-button')` |
| `inventory.page.js` | **XPath** | `$('//div[@class="inventory_item"][.//div[contains(@class,"inventory_item_name")...]]')` |
| `inventory.page.js` | CSS (chained) | `card.$('.inventory_item_price')` |
| `product.detail.page.js` | CSS | `$('.inventory_details_price')` |
| `product.detail.page.js` | **XPath** | `$('//button[@data-test="add-to-cart"]')` |
| `footer.page.js` | CSS (`data-test`) | `$('[data-test="social-twitter"]')` |
| `footer.page.js` | **XPath** | `$('//ul[contains(@class,"social")]//li[...]//a')` |

---

## Custom Logger

Every UC-1 step logs the product being verified and assertion results with timestamps and colour-coded levels:

```
[2026-06-29 16:06:00.779] [INFO] [UC1] Capturing inventory data for: "Sauce Labs Fleece Jacket"
[2026-06-29 16:06:00.779] [INFO] [UC1]   Price:       $49.99
[2026-06-29 16:06:00.858] [INFO] [UC1] Price check — Inventory: "$49.99" | Detail page: "$49.99"
[2026-06-29 16:06:00.858] [INFO] [UC1] Price assertion PASSED
```

---

## BDD Feature Files

### UC-1 — `Scenario Outline` with parametrized product names

```gherkin
Scenario Outline: Verify <product> details match inventory and add to cart
  When I capture the price and description of "<product>" from the inventory
  And I click on the product title "<product>"
  Then the price on the detail page should match the inventory price
  ...

Examples:
  | product                  |
  | Sauce Labs Fleece Jacket |
  | Sauce Labs Bike Light    |
```

### UC-2 — Social links visibility + URL assertion

```gherkin
Scenario: Footer social links are visible after scrolling
  When I scroll to the footer
  Then the Twitter link should be visible
  And the Facebook link should be visible
  And the LinkedIn link should be visible

@bonus
Scenario: Social links point to correct URLs
  When I scroll to the footer
  Then the Twitter link href should contain "twitter.com"
  ...
```

---

## Test Results (latest run)

```
Spec Files: 4 passed, 4 total (100% completed) in 00:00:16

Firefox 152.0.3 — UC-1: 18 passing  |  UC-2: 14 passing
Edge    149.0.4 — UC-1: 18 passing  |  UC-2: 14 passing
```

Both browsers ran in **parallel** (4 workers simultaneously).
