class LoginPage {
  constructor(page) {
    this.page = page;
    this.baseURL = process.env.BASE_URL;

    //locators
    this.userNameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }
  async launchBrowser() {
    console.log(`Launching the base URL : ${this.baseURL}`);
    await this.page.goto(this.baseURL);
    console.log("Page opened successfully");
  }

  async login(userName, password) {
    await this.userNameInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
module.exports = { LoginPage };
