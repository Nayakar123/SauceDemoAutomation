// @ts-check
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const userDeatils = require("../data/userDetails");
const constants = require("../data/constants");

/**@type{LoginPage} */
let loginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.launchBrowser();
});

test("Sauce Demo Page Successful Login using Valid Credentials @smoke", async ({
  page,
}) => {
  await loginPage.login(
    userDeatils.standardUser.userName,
    userDeatils.standardUser.password,
  );
  // await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page).toHaveURL(constants.urls.inventroryURL);
  await expect(page.locator(".title")).toHaveText(constants.text.productTitle);
});
