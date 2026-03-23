export class BasketPage {
    constructor(page) {
        this.page = page;
        this.firstItemInBasket = page.locator('[id="cart-item-name-5"]');
        this.firstItemInBasketPrice = page.locator('[id="cart-item-price-5"]');
        this.secondItemInBasketName = page.locator('[id="cart-item-name-6"]');
        this.secondItemInBasketPrice = page.locator('[id="cart-item-price-6"]');
        this.totalValue = page.locator('[id="cart-total"]');

        this.checkoutBtn = page.locator('[id="cart-checkout-button"]');

        this.decreaseSecondItemItemBtn = page.locator('[id="cart-item-decrease-6"]');
        this.decreasefirstItemItemBtn = page.locator('[id="cart-item-decrease-5"]');
        this.increaseSecondItemtemBtn = page.locator('[id="cart-item-increase-6"]');
        this.increasefirstItemItemBtn = page.locator('[id="cart-item-increase-5"]');
    }

    async checkTotalPrice(){
        // await this.checkoutBtn.click();
        // await this.page.waitForURL('/checkout');
    }

    async checkoutButtonClick(){
        await this.checkoutBtn.click();
        await this.page.waitForURL('/checkout');
    }

}