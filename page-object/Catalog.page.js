export class CatalogPage {
    constructor(page) {
        this.page = page;
        this.firstProduct = page.locator('[id="product-add-5"]');
        this.secondProduct = page.locator('[id="product-add-6"]');
        this.basketCount = page.locator('[id="cart-count"]');

        this.firstProductName = page.locator('[id="product-name-5"]');
        this.firstProductPrice = page.locator('[id="product-price-5"]');
        this.secondProductName = page.locator('[id="product-name-6"]');
        this.secondProductPrice = page.locator('[id="product-price-6"]');
    }

    async selectProducts(){
        await this.firstProduct.click({delay: 1000});
        await this.secondProduct.click({delay: 1000});
        await this.page.waitForLoadState('networkidle');
        await this.basketCount.waitFor();
        const itemsInfo = await this.getProductInfo();
        return itemsInfo;
    }

    async gotoBasket() {
        await this.basketCount.click();
    }

    async getProductInfo(){
        return {
            firstProduct: {
                name: await this.firstProductName.innerText(),
                price: await this.firstProductPrice.innerText(),
            },

            secondProduct: {
                name: await this.secondProductName.innerText(),
                price: await this.secondProductPrice.innerText(),
            }
        }
    }
}