import { test as base } from '@playwright/test';

export type TestOptions = {
    testDataForOrder: {
        username: string;
        password: string;
        productName: string;
        name: string;
    }
};
export const customtest = base.extend<TestOptions>(
    {
        testDataForOrder: {
            username: "abcdefg1234@gmail.com",
            password: "12345678",
            productName: "ZARA COAT 3",
            name: "Nilay"
        }
    }
)