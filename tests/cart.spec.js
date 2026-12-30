//@ts-check
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { Inventory } = require("../pages/InventoryPage");
const { Cart } = require("../pages/CartPage");
const constants = require("../data/constants");
const userDetails = require("../data/userDetails");

/**@type{LoginPage} */
let loginPage;

/**@type{Inventory} */
let inventory;

/**@type{Cart} */
let cart;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  inventory = new Inventory(page);
  cart = new Cart(page);
  await loginPage.launchBrowser();
  await loginPage.login(
    userDetails.standardUser.userName,
    userDetails.standardUser.password,
  );
});

test("Product which is added should apear in the cart page", async ({
  page,
}) => {
  inventory.addProductToCart(constants.text.sauceLabBackBag);
  inventory.addProductToCart(constants.text.sauceLabBikeLight);
  await cart.goToCart();
  //   await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page).toHaveURL(constants.urls.cartURL);
  const itemName = await cart.getAllCartProductsDetails();
  expect(itemName).toEqual([
    constants.text.sauceLabBackBag,
    constants.text.sauceLabBikeLight,
  ]);
});

test("Remove the product from the cart page", async ({ page }) => {
  inventory.addProductToCart(constants.text.sauceLabBackBag);
  inventory.addProductToCart(constants.text.sauceLabBikeLight);
  await cart.goToCart();
  await cart.removeProduct(constants.text.sauceLabBikeLight);
  const count = await cart.getCartCountAfterRemove();
  expect(count).toBe(1);

  const remainingItems = await cart.getAllCartProductsDetails();
  expect(remainingItems).toEqual(constants.text.sauceLabBikeLight);
});

test("Add product to cart and checkout", async ({ page }) => {
  inventory.addProductToCart(constants.text.sauceLabBackBag);
  inventory.addProductToCart(constants.text.sauceLabBikeLight);
  await cart.goToCart();

  await cart.clickCheckout();
  await cart.fillUserInformation(
    constants.chckoutUserDetails.firstName,
    constants.chckoutUserDetails.lastName,
    constants.chckoutUserDetails.zipCode,
  );
  await cart.clickContinue();
  await expect(page).toHaveURL(constants.urls.checkOutURL);

  const subTotal = await cart.getSubTotal();
  const taxTotal = await cart.getTax();
  const total = await cart.getTotal();

  expect(total).toBeCloseTo(subTotal + taxTotal, 2);

  cart.clickFinishButton();

  await expect(page).toHaveURL(constants.urls.finalURL);
  await expect(cart.confirmMessage).toHaveText("Thank you for your order!");
});
