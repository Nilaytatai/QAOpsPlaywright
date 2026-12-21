import { expect, Locator, Page } from '@playwright/test'

export class DashboardPage {
    readonly page: Page
    readonly products: Locator
    readonly productsText: Locator
    readonly cart: Locator
    readonly allproducts: Locator


    constructor(page: Page) {
        this.page = page
        this.allproducts =page.locator(".container .row")
        this.products = page.locator(".card-body")
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
    }

    async searchProduct(productName: string) {
        await this.allproducts.waitFor()
        const titles: string[] = await this.productsText.allTextContents()
        console.log(titles)
        const count: number = await this.products.count();

        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                await this.products.nth(i).locator("text = Add to Cart").click();
                break;
            }
        }

    }
    async navigateToCart() {
        await this.cart.click()
    }

}