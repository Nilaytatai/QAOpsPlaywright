import { test as base } from '../fixtures/base_fixture';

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