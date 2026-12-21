import { Locator, Page } from "@playwright/test";

export class OrderConfirmationPage{
    readonly page : Page
    readonly orderconfirmationtext : Locator
    readonly orderId : Locator
    readonly ordersHistoryPagelink : Locator

    constructor(page: Page){
        this.page = page
        this.orderconfirmationtext = page.locator(".hero-primary")
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted").first()
        this.ordersHistoryPagelink = page.locator("tr td label", {hasText:" Orders History Page "})
    }

    async verifyOrderandGenerateOrderID(){
        const pipewithOrderId: any =  await this.orderId.textContent()
        const orderId: any = pipewithOrderId?.replaceAll("|","").trim()
        return orderId
    }

    async proceedToOrderHistryPage(){
        await this.ordersHistoryPagelink.click()
    }
}