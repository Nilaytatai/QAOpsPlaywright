//import { test, expect } from '@playwright/test'
//import { POManager } from '../pageobjects/POManager'
import { test, expect } from '../fixtures/base_fixture'
import { customtest1 } from '../fixtures/authFixture';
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

        // test.beforeEach(async ({ page }) => {
        //     await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        // })

        test(`Login to Complete Order - ${data.username} - ${data.productName}`, async ({ loginPage, dashBoardPage, checkoutPage, paymentPage, orderConfirmationPage, orderHistoryPage }) => {
            // Without use POManager using fixture
            //const pomanager = new POManager(page)

            // await pomanager.loginPage.login(data.username, data.password)  
            await loginPage.open()

            // For use .env value need to install npm i --save-dev @types/node and then configure tsconfig.json 
            // When auth.setup.ts is not configured then enable this below line
            //await loginPage.login(process.env.TEST_USERNAME!, data.password) // getting username from .env and password from placeorderTestData.json file

            // await pomanager.dashboardPage.searchProduct(data.productName)
            // await pomanager.dashboardPage.navigateToCart()
            await dashBoardPage.searchProduct(data.productName)
            await dashBoardPage.navigateToCart()

            // await pomanager.checkoutPage.confirmCheckout(data.productName)
            await checkoutPage.confirmCheckout(data.productName)

            // await expect(pomanager.paymentPage.shippingMailId).toContainText(data.username)
            // await pomanager.paymentPage.paymentProcess("ind", "India", data.name)

            await expect(paymentPage.shippingMailId).toContainText(data.username)
            await paymentPage.paymentProcess("ind", "India", data.name)

            //await expect(pomanager.orderConfirmationPage.orderconfirmationtext).toHaveText(" Thankyou for the order. ")
            await expect(orderConfirmationPage.orderconfirmationtext).toHaveText(" Thankyou for the order. ")


            //const orderId = await pomanager.orderConfirmationPage.verifyOrderandGenerateOrderID()
            const orderId = await orderConfirmationPage.verifyOrderandGenerateOrderID()

            //await pomanager.orderConfirmationPage.proceedToOrderHistryPage()
            await orderConfirmationPage.proceedToOrderHistryPage()

            //await pomanager.orderHistoryPage.searchOrderandSelect(orderId!)
            await orderHistoryPage.searchOrderandSelect(orderId!)

        })
    }

})


test.describe("Custome Test", () => {

    // test.beforeEach(async ({ page }) => {
    //     await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    // })

    //Project-Level Parameterization (Fixtures & Config)
    customtest("@Web Login to Complete Order ", async ({ loginPage, dashBoardPage, checkoutPage, paymentPage, orderConfirmationPage, orderHistoryPage, testDataForOrder }) => {

        // await loginPage.open()
        // await loginPage.login(testDataForOrder.username, testDataForOrder.password) // When auth.setup.ts is not configured
        await loginPage.open()

        await dashBoardPage.searchProduct(testDataForOrder.productName)

        await dashBoardPage.navigateToCart()

        await checkoutPage.confirmCheckout(testDataForOrder.productName)

        await expect(paymentPage.shippingMailId).toContainText(testDataForOrder.username)
        await paymentPage.paymentProcess("ind", "India", testDataForOrder.name)

        await expect(orderConfirmationPage.orderconfirmationtext).toHaveText(" Thankyou for the order. ")

        const orderId: any = await orderConfirmationPage.verifyOrderandGenerateOrderID()

        await orderConfirmationPage.proceedToOrderHistryPage()

        await orderHistoryPage.searchOrderandSelect(orderId!)

        
    })

})

