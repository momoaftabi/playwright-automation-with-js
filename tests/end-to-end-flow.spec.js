const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/LoginPage');
const { InventoryPage } = require('../Pages/InventoryPage');
const { CartPage } = require('../Pages/CartPage');
const { CheckoutPage } = require('../Pages/CheckoutPage');
const loginData = require('../test-data/loginData');
const checkoutData = require('../test-data/checkoutData');

test("Test Shopping App FLow", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await loginPage.login(loginData.username, loginData.password);
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart();
    const cartPage = new CartPage(page);
    await cartPage.cartActions();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.finishShopping(checkoutData.firstName, checkoutData.lastName, checkoutData.zipCode);
    await expect (page).toHaveTitle('Swag Labs');
});