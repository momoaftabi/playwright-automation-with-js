//Include playwright module
const {expect} = require('@playwright/test');

//create class
exports.InventoryPage = class InventoryPage{

    /**
     * 
     * @param {import ('@playwright/test').Page} page 
     */
    constructor(page){
        this.page = page;
        this.bikeLight = page.locator('#add-to-cart-sauce-labs-bike-light');
        this.bagpack = page.locator('#add-to-cart-sauce-labs-backpack');
        this.onesie = page.locator('#add-to-cart-sauce-labs-onesie');
    }
   
    async addToCart(){
        await this.bagpack.click();
        await this.bikeLight.click();
        await this.onesie.click();
    }
}