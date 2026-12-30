//@ts-check
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { Inventory } = require("../pages/InventoryPage");
const constants = require("../data/constants");

/**@type{LoginPage} */
let loginPage;

/**@type{Inventory} */
let inventory;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  inventory = new Inventory(page);
  await loginPage.launchBrowser();
});

test("Cart badge should update when products added", async ({ page }) => {
  inventory.addProductToCart(constants.text.sauceLabBackBag);
  inventory.addProductToCart(constants.text.sauceLabBikeLight);
  const cartCount = await inventory.getCartCount;
  expect(cartCount).toBe(2);
});

test("Sort functionality validation", async ({ page }) => {
  inventory.sortBy(constants.sortOption.priceLowToHigh);
  const prices = await inventory.getAllProductPrices();
  const sortedPrices = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sortedPrices);
});
