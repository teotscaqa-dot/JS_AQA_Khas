import {expect, test} from '@playwright/test';

import {newUser1} from '../data/testData';
import {cardData} from '../data/testData';

import {RegisterPage} from '../page-object/Register.page';
import {LoginPage} from '../page-object/Login.page';
import {CatalogPage} from '../page-object/Catalog.page';
import {BasketPage} from '../page-object/Basket.page';
import {CheckoutPage} from '../page-object/Checkout.page';
import {MyAccountPage} from '../page-object/MyAccount.page';

let items;

test.setTimeout(50 * 1000);
// test.use({viewport: {width:1980, height: 1080}});

test.describe('E2E: order flow', () => {
    test.beforeAll(async () => {
        console.log('beforeAll: prepare test data');
        console.log('beforeAll: generate user data');
        console.log('beforeAll: ready');
    });

    test.beforeEach(async () => {
        console.log('beforeEach: precondition');
    });

    test.afterEach(async ({page}, testInfo) => {
        if (testInfo.status() !== testInfo.expectedStatus) {
            console.log(`afterEach: test failed ${testInfo.title}`);

            await page.screenshot({
                path: `test-results/${testInfo.title}-failed.png`,
                fullPage: true,
            })
        }
    })


    test('Create user, login, order 2 items, payment', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        const loginPage = new LoginPage(page);
        const catalogPage = new CatalogPage(page);
        const checkoutPage = new CheckoutPage(page);
        const myAccountPage = new MyAccountPage(page);
        const basketPage = new BasketPage(page);


        await test.step('Open login page', async () => {
            await registerPage.openLoginPage();

        })
        await test.step('Open register page, register new user', async () => {
            await registerPage.openLoginPage();
            await registerPage.fillRegistrationForm(newUser1);
        })

        await test.step('Login with the credentials', async () => {
            await loginPage.login(newUser1.email, newUser1.password);
        })

        await test.step('Add products to cart', async () => {
            items = await catalogPage.selectProducts();
        })

        await test.step('Check product counter in basket(qty)', async () => {
            await expect(catalogPage.basketCount).toContainText('2', {timeout: 2000});
        })

        await test.step('Navigate to basket', async () => {
            await catalogPage.gotoBasket();
        })

        await test.step('Verify product details in basket', async () => {
            await expect(basketPage.firstItemInBasket).toHaveText(items.firstProduct.name);
            await expect(basketPage.firstItemInBasketPrice).toHaveText(items.firstProduct.price);
            await expect(basketPage.secondItemInBasketName).toHaveText(items.secondProduct.name);
            await expect(basketPage.secondItemInBasketPrice).toHaveText(items.secondProduct.price);
        })

        await test.step('Verify total price', async () => {
            const clearSecondItemPriceNumber = Number((await basketPage.secondItemInBasketPrice.innerText()).replace(/\D/g, ''));
            const clearFirstItemPriceNumber = Number((await basketPage.firstItemInBasketPrice.innerText()).replace(/\D/g, ''));
            const clearTotalNumber = parseInt((await basketPage.totalValue.innerText()).replace(/[^\d.]/g, ''), 10);
            expect(clearTotalNumber).toBe(clearSecondItemPriceNumber + clearFirstItemPriceNumber);
        })

        await test.step('Navigate to checkout page', async () => {
            await basketPage.navigateToCheckoutPage();
        })

        await test.step('Fill payment data and submit', async () => {
            await checkoutPage.fillPaymentData(cardData.cardNumber, cardData.cardDate, cardData.cardCVV);
        })

        await test.step('Verify successful order', async () => {
            await expect(checkoutPage.successOrder).toBeVisible({timeout:8000});
            await expect(checkoutPage.page).toHaveURL('/checkout');
        })

        await test.step('Navigate to my account', async () => {
            await checkoutPage.goToMyAccount();
            await expect(checkoutPage.page).toHaveURL('/account');
        })

        await test.step('Verify total amount in order', async () => {
            const totalPrice = Number(items.firstProduct.price.replace('$', '')) + Number(items.secondProduct.price.replace('$', ''));
            await expect(myAccountPage.totalAmountField).toContainText(`${totalPrice}`);
        })

        await test.step('Verify items list', async () => {
            await expect(myAccountPage.items.first()).toBeVisible();
            await expect(myAccountPage.items.last()).toBeVisible();
            await expect(myAccountPage.logoutButton).toBeEnabled();
        })

        await test.step('Logout', async () => {
            await myAccountPage.logout();
        })
    });
})