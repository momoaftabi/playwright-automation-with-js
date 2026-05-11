//Include playwright module
const {expect} = require('@playwright/test');

//create class
exports.CartPage = class CartPage{

    /**
     * 
     * @param {import ('@playwright/test').Page} page 
     */
    constructor(page){
        this.page = page;
        this.cartIcon = page.locator('#shopping_cart_container');
        this.removeItem  = page.locator('#remove-sauce-labs-bike-light');
        this.checkout = page.locator('#checkout');
    }
    async cartActions(){
        await this.cartIcon.click();
        await this.removeItem.click();
        await this.checkout.click();
    }
  
}