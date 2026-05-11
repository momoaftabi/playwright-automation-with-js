//Include playwright module
const {expect} = require('@playwright/test');

//create class
exports.CheckoutPage = class CheckoutPage{

    /**
     * 
     * @param {import ('@playwright/test').Page} page 
     */
    constructor(page){
        this.page = page;
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.zipCode = page.locator('#postal-code');
        this.continue = page.locator('#continue');
        this.finish = page.getByRole('button', { name: 'finish' });
        this.backHome = page.locator('#back-to-products');
    }
    
    async finishShopping(firstName, lastName, zipCode){
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.zipCode.fill(zipCode);
        await this.continue.click();
        await this.finish.click();
        await this.backHome.click();
    }
}