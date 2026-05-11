//Include playwright module
const {expect} = require('@playwright/test');

//create class
exports.LoginPage = class LoginPage{

    /**
     * 
     * @param {import ('@playwright/test').Page} page 
     */
    constructor(page){
        this.page = page;
        this.userName = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }
    async navigateToUrl(){
        await this.page.goto(process.env.URL);
    }
    async login(userName, password){
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}