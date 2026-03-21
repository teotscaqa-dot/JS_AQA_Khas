import {expect} from "@playwright/test";

export class BasketPage {
    constructor(page, tabletNameValue, coffeeMachineNameValue, tabletPriceValue, coffeeMachinePriceValue) {
        this.page = page;
        this.coffeMachineInBasketName = page.locator('[id="cart-item-name-6"]');
        this.tabletInBasket = page.locator('[id="cart-item-name-5"]');
        this.coffeeMachineInBasketPrice = page.locator('[id="cart-item-price-6"]');
        this.tabletInBasketPrice = page.locator('[id="cart-item-price-5"]');
        this.totalValue = page.locator('[id="cart-total"]');

        this.checkoutBtn = page.locator('[id="cart-checkout-button"]');

        this.decreaseCoffeMachineItemBtn = page.locator('[id="cart-item-decrease-6"]');
        this.decreaseTabletItemBtn = page.locator('[id="cart-item-decrease-5"]');
        this.increaseCoffeMachineItemBtn = page.locator('[id="cart-item-increase-6"]');
        this.increaseTabletItemBtn = page.locator('[id="cart-item-increase-5"]');

        this.tabletNameValue = tabletNameValue;
        this.coffeeMachineNameValue = coffeeMachineNameValue;
        this.tabletPriceValue = tabletPriceValue;
        this.coffeeMachinePriceValue = coffeeMachinePriceValue;
    }

    async compareProductsDetails(){
        await expect(this.coffeMachineInBasketName).toHaveText(this.coffeeMachineNameValue);
        await expect(this.tabletInBasket).toHaveText(this.tabletNameValue);
        await expect(this.tabletInBasketPrice).toHaveText(this.tabletPriceValue);
        await expect(this.coffeeMachineInBasketPrice).toHaveText(this.coffeeMachinePriceValue);
    }

    async checkTotalPrice(){
        const clearCoffeeMachinePriceNumber = Number((await this.coffeeMachineInBasketPrice.innerText()).replace(/\D/g, ''));
        const clearTabletPriceNumber = Number((await this.tabletInBasketPrice.innerText()).replace(/\D/g, ''));
        const clearTotalNumber = parseInt((await this.totalValue.innerText()).replace(/[^\d.]/g, ''), 10);
        expect(clearTotalNumber).toBe(clearCoffeeMachinePriceNumber + clearTabletPriceNumber);
        await this.checkoutBtn.click();
        await this.page.waitForURL('https://aqa-app.vercel.app/checkout');
    }

    async checkoutButtonClick(){
        await this.checkoutBtn.click();
        await this.page.waitForURL('https://aqa-app.vercel.app/checkout');
    }

}