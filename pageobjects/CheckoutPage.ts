import { Locator, Page, expect } from "@playwright/test"

export class CheckoutPage {

    readonly page: Page
    readonly cartContainer : Locator
    readonly checkoutButton : Locator

    constructor(page: Page) {
        this.page = page;
        this.cartContainer = this.page.locator(".cart")
        this.checkoutButton = this.page.getByRole("button",{name:"Checkout"})

    }

    async confirmCheckout(productName: string){
        await this.cartContainer.waitFor();
        await expect(this.cartContainer.locator("h3")).toContainText(productName)
        await this.checkoutButton.click()

    }

}