import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashBoardPage";
import { CheckoutPage } from "./CheckoutPage";
import { PaymentPage } from "./PaymentPage";
import { OrderConfirmationPage } from "./OrderConfirmationPage";
import { OrderHistoryPage } from "./OrderHistoryPage";

export class POManager {
    readonly loginPage: LoginPage;
    readonly dashboardPage: DashboardPage;
    readonly checkoutPage: CheckoutPage;
    readonly paymentPage: PaymentPage;
    readonly orderConfirmationPage : OrderConfirmationPage;
    readonly orderHistoryPage : OrderHistoryPage;


    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.paymentPage = new PaymentPage(page);
        this.orderConfirmationPage = new OrderConfirmationPage(page)
        this.orderHistoryPage = new OrderHistoryPage(page)
    }

}