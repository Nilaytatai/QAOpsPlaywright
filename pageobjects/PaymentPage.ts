import { Locator, Page } from "@playwright/test";

export class PaymentPage{
    readonly page: Page
    readonly countryTextBox: Locator
    readonly dropdown : Locator
    readonly placeOrderButton : Locator
    readonly nameTextBox: Locator
    readonly shippingMailId : Locator


    constructor(page: Page){
        this.page = page
        this.countryTextBox = page.getByPlaceholder("Select Country")
        this.dropdown = page.locator(".ta-results")
        this.nameTextBox = page.locator(".form__cc").locator("div",{hasText:"Name on Card "}).locator("input")
        this.placeOrderButton = page.locator(".action__submit")
        this.shippingMailId = page.locator(".payment__shipping label")
    }

    async paymentProcess(shortCountry: string, countryName: string, name: string){
        await this.countryTextBox.pressSequentially(shortCountry, {delay:100})
        await this.dropdown.waitFor()
        const optionsCount: number = await this.dropdown.locator("button").count();
        for(let i=0; i< optionsCount ; i++){
            let optionText: any = await this.dropdown.locator("button").nth(i).textContent()
            //await this.dropdown.waitFor()
            console.log(optionText)
            if(optionText?.trim() === countryName)
            {
                await this.dropdown.locator("button").nth(i).click()
                break;
            }
        }
        
        await this.nameTextBox.fill(name)
        await this.placeOrderButton.click();
    }
}