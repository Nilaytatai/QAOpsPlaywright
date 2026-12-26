//Copied code from https://playwright.dev/docs/auth
import { test as setup, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { LoginPage } from '../pageobjects/LoginPage';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page, request }) => {
    if (fs.existsSync(authFile)) {
        // Login
        const loginResponse = await request.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
            data: {
                userEmail: process.env.TEST_USERNAME,
                userPassword: process.env.TEST_PASSWORD
            }
        })
        //Generic Assertion check status code is equal to 200 or not
        expect(loginResponse.status()).toBe(200)
        //Convert to json
        const responseLoginJson = await loginResponse.json()
        // extract token from response
        const token = responseLoginJson.token

        const storageStateFile = JSON.parse(fs.readFileSync(authFile, 'utf-8'))
        storageStateFile.origins[0].localStorage[0].value = token
        fs.writeFileSync(authFile, JSON.stringify(storageStateFile, null, 2))

        return token;

    }
    else {
        // Perform authentication steps. Replace these actions with your own.
        const login = new LoginPage(page)
        await login.open()
        await login.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!)

        // End of authentication steps.

        await page.context().storageState({ path: authFile });
    }

});