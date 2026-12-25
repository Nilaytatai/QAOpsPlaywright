import { test as base , expect } from '@playwright/test'
import { CheckoutPage } from '../pageobjects/CheckoutPage'
import { DashboardPage } from '../pageobjects/DashBoardPage'
import { LoginPage } from '../pageobjects/LoginPage'
import { OrderConfirmationPage } from '../pageobjects/OrderConfirmationPage'
import { OrderHistoryPage } from '../pageobjects/OrderHistoryPage'
import { PaymentPage } from '../pageobjects/PaymentPage'

type Pages = {
    loginPage : LoginPage;
    dashBoardPage : DashboardPage;
    checkoutPage : CheckoutPage;
    paymentPage : PaymentPage;
    orderConfirmationPage : OrderConfirmationPage;
    orderHistoryPage : OrderHistoryPage;
}

export const test = base.extend<Pages>({
    loginPage : async({ page }, use ) => {
        await use(new LoginPage(page))
    },
    dashBoardPage : async({ page }, use ) => {
        await use(new DashboardPage(page))
    },
    checkoutPage : async({ page }, use) =>{
        await use(new CheckoutPage(page))
    },
    paymentPage : async({page}, use )=>{
        await use(new PaymentPage(page))
    },
    orderConfirmationPage : async({page}, use )=>{
        await use(new OrderConfirmationPage(page))
    },
    orderHistoryPage : async({page}, use )=>{
        await use(new OrderHistoryPage(page))
    }
})
export { expect }