import {expect, test} from '@playwright/test';

import {newUser1} from '../data/testData';
import {cardData} from '../data/testData';

import {RegisterPage} from '../page-object/Register.page';
import {LoginPage} from '../page-object/Login.page';
import {CatalogPage} from '../page-object/Catalog.page';
import {BasketPage} from '../page-object/Basket.page';
import {CheckoutPage} from '../page-object/Checkout.page';
import {MyAccountPage} from '../page-object/MyAccount.page';

test.setTimeout(50 * 1000);
// test.use({viewport: {width:1980, height: 1080}});

test('Create user, login, order 2 items, payment', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);
    const catalogPage = new CatalogPage(page);
    const checkoutPage = new CheckoutPage(page);
    const myAccountPage = new MyAccountPage(page);
    const basketPage = new BasketPage(page);



    await registerPage.openLoginPage();
    await registerPage.fillRegistrationForm(newUser1);
    await loginPage.login(newUser1.email, newUser1.password);
    const items = await catalogPage.selectProducts();

    await expect(catalogPage.basketCount).toContainText('2', {timeout: 2000});

    await catalogPage.gotoBasket();

    await expect(basketPage.firstItemInBasket).toHaveText(items.firstProduct.name);
    await expect(basketPage.firstItemInBasketPrice).toHaveText(items.firstProduct.price);
    await expect(basketPage.secondItemInBasketName).toHaveText(items.secondProduct.name);
    await expect(basketPage.secondItemInBasketPrice).toHaveText(items.secondProduct.price);

    const clearSecondItemPriceNumber = Number((await basketPage.secondItemInBasketPrice.innerText()).replace(/\D/g, ''));
    const clearFirstItemPriceNumber = Number((await basketPage.firstItemInBasketPrice.innerText()).replace(/\D/g, ''));
    const clearTotalNumber = parseInt((await basketPage.totalValue.innerText()).replace(/[^\d.]/g, ''), 10);
    expect(clearTotalNumber).toBe(clearSecondItemPriceNumber + clearFirstItemPriceNumber);

    await basketPage.checkTotalPrice();

    await basketPage.checkoutButtonClick();
    await checkoutPage.fillPaymentData(cardData.cardNumber, cardData.cardDate, cardData.cardCVV);

    await expect(checkoutPage.successOrder).toBeVisible({timeout:8000});
    await expect(checkoutPage.page).toHaveURL('/checkout');

    await checkoutPage.goToMyAccount();

    await expect(checkoutPage.page).toHaveURL('/account');

    const totalPrice = Number(items.firstProduct.price.replace('$', '')) + Number(items.secondProduct.price.replace('$', ''));
    await expect(myAccountPage.totalAmountField).toContainText(`${totalPrice}`);

    await expect(myAccountPage.items.first()).toBeVisible();
    await expect(myAccountPage.items.last()).toBeVisible();
    await expect(myAccountPage.logoutButton).toBeEnabled();

    await myAccountPage.logout();
});