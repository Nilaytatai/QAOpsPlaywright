import { Locator, Page } from "@playwright/test";

export class OrderHistoryPage{
    readonly page : Page
    readonly ordersTable : Locator
    readonly rows :Locator

    constructor(page:Page){
        this.page =page
        this.ordersTable = page.locator("tbody")
        this.rows = page.locator("tbody tr")

    }

    async searchOrderandSelect(orderId : string){
        await this.ordersTable.waitFor();

        for(let i=0; i<await this.rows.count(); i++)
        {
            const rowOrderId: any = await this.rows.nth(i).locator("th").textContent();
            if(rowOrderId?.includes(orderId))
            {
                await this.rows.nth(i).getByRole("button",{name:"View"}).click()
                break;
            }
        }
    }
}