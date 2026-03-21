import {expect} from "@playwright/test";

export class CatalogPage {
    constructor(page) {
        this.page = page;
        this.coffeeMachineProduct = page.locator('[id="product-add-6"]');
        this.tabletProduct = page.locator('[id="product-add-5"]');
        this.basketCount = page.locator('[id="cart-count"]');

        this.tabletName = page.locator('[id="product-name-5"]');
        this.coffeeMachineName = page.locator('[id="product-name-6"]');
        this.tabletPrice = page.locator('[id="product-price-5"]');
        this.coffeeMachinePrice = page.locator('[id="product-price-6"]');

        this.tabletNameValue = ('');
        this.coffeeMachineNameValue = ('');
        this.tabletPriceValue = ('');
        this.coffeeMachinePriceValue = ('');
    }

    async selectProducts(){
        await this.coffeeMachineProduct.click({delay: 1000});
        await this.tabletProduct.click({delay: 1000});
        await this.page.waitForLoadState('networkidle');
        await this.basketCount.waitFor();
        await expect(this.basketCount).toHaveText('2', {timeout: 2000});
        await this.saveProductInfo();
        await this.basketCount.click();
    }

    async saveProductInfo(){
        this.tabletNameValue = await this.tabletName.innerText();
        this.coffeeMachineNameValue = await this.coffeeMachineName.innerText();
        this.tabletPriceValue = await this.tabletPrice.innerText();
        this.coffeeMachinePriceValue = await this.coffeeMachinePrice.innerText();
    }
}