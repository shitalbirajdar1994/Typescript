class LoginPage {

    private enterUsername() {
        console.log("Username entered");
    }

    private enterPassword() {
        console.log("Password entered");
    }

    private clickLoginButton() {
        console.log("Login button clicked");
    }

    login() {
        this.enterUsername();
        this.enterPassword();
        this.clickLoginButton();
    }
}
let loginPage = new LoginPage();
loginPage.login();