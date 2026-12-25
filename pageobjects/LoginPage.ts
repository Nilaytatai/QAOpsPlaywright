import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page
    readonly userName: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.userName = page.locator("#userEmail")
        this.password = page.locator("#userPassword")
        this.loginButton = page.locator("#login")
    }
    
    async open() {
        await this.page.goto('login');
    }

    async login(username: string, password: string) {
        await this.userName.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
        await this.page.waitForLoadState('networkidle')
    }
}