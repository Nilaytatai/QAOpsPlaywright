import { customtest as base } from '../utils/test-base';
import { LoginPage } from '../pageobjects/LoginPage';

type Auth = { authenticated : void };

export const customtest1 = base.extend<Auth>({
    authenticated : [async({page}, use) => {
        const login = new LoginPage(page)
        await login.open()
        await login.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
        await use();
    },{ auto: true }]
});
