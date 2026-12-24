import { test, expect } from '@playwright/test'
import { POManager } from '../pageobjects/POManager'
import placeorderTestData from '../utils/placeorderTestData.json'
import { customtest } from '../utils/test-base'

//Json --> String --> Javascript object
const dataset = JSON.parse(JSON.stringify(placeorderTestData))

//test.describe.configure({mode:"parallel"})
//test.describe.configure({mode:"serial"})
//Test-Level Parameterization (Data-Driven)

test.describe("2 tests are serially", () => {
    
    test.describe.configure({ mode: 'serial' })
    for (const data of dataset) {

        test.beforeEach(async ({ page }) => {
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        })

        test(`Login to Complete Order - ${data.username} - ${data.productName}`, async ({ page }) => {

            const pomanager = new POManager(page)
            await pomanager.loginPage.login(data.username, data.password)

            await pomanager.dashboardPage.searchProduct(data.productName)
            await pomanager.dashboardPage.navigateToCart()

            await pomanager.checkoutPage.confirmCheckout(data.productName)

            await expect(pomanager.paymentPage.shippingMailId).toContainText(data.username)
            await pomanager.paymentPage.paymentProcess("ind", "India", data.name)

            await expect(pomanager.orderConfirmationPage.orderconfirmationtext).toHaveText(" Thankyou for the order. ")

            const orderId = await pomanager.orderConfirmationPage.verifyOrderandGenerateOrderID()

            await pomanager.orderConfirmationPage.proceedToOrderHistryPage()

            await pomanager.orderHistoryPage.searchOrderandSelect(orderId!)

        })
    }

})




test.describe("Custome Test", () => {
    //Project-Level Parameterization (Fixtures & Config)
    test.beforeEach(async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    })

    customtest("@Web Login to Complete Order ", async ({ page, testDataForOrder }) => {

        const pomanager = new POManager(page)

        await pomanager.loginPage.login(testDataForOrder.username, testDataForOrder.password)

        await pomanager.dashboardPage.searchProduct(testDataForOrder.productName)

        await pomanager.dashboardPage.navigateToCart()

        await pomanager.checkoutPage.confirmCheckout(testDataForOrder.productName)

        await expect(pomanager.paymentPage.shippingMailId).toContainText(testDataForOrder.username)
        await pomanager.paymentPage.paymentProcess("ind", "India", testDataForOrder.name)

        await expect(pomanager.orderConfirmationPage.orderconfirmationtext).toHaveText(" Thankyou for the order. ")

        const orderId: any = await pomanager.orderConfirmationPage.verifyOrderandGenerateOrderID()

        await pomanager.orderConfirmationPage.proceedToOrderHistryPage()

        await pomanager.orderHistoryPage.searchOrderandSelect(orderId!)


    })

})
