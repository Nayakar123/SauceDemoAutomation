class Cart {
  constructor(page) {
    //Page Locators
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.cartItem = page.locator('[data-test="inventory-item"]');
    this.checkout = page.getByRole("button", { name: "Checkout" });
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.zipCode = page.locator('[data-test="postalCode"]');
    this.clickContinueButton = page.locator('[data-test="continue"]');
    this.subTotal = page.locator('[data-test="subtotal-label"]');
    this.taxTotal = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.confirmMessage = page.locator('[data-test="complete-header"]');
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async getAllCartProductsDetails() {
    return await this.itemNames.allTextContents();
  }

  async removeProduct(productName) {
    const item = this.getCartItem(productName);
    await item.getByRole("button", { name: "Remove" }).click();
  }

  getCartItem(productName) {
    return this.cartItem.filter({ hasText: productName });
  }

  async getCartCountAfterRemove() {
    return this.cartItem.count();
  }

  async clickCheckout() {
    await this.checkout.click();
  }

  async fillUserInformation(firstName, lastName, zipCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.zipCode.fill(zipCode);
  }

  async clickContinue() {
    await this.clickContinueButton.click();
  }

  async getSubTotal() {
    const text = await this.subTotal.textContent();
    return parseFloat(text.replace("Item total: $", ""));
  }

  async getTax() {
    const text = await this.taxTotal.textContent();
    return parseFloat(text.replace("Tax: $", ""));
  }

  async getTotal() {
    const text = await this.total.textContent();
    return parseFloat(text.replace("Total: $", ""));
  }

  async clickFinishButton() {
    await this.finishButton.click();
  }
}
module.exports = { Cart };
