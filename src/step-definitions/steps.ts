import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals';

import LoginPage from '../pageobjects/login.page';
import Page from '../pageobjects/page';

const pages: { [key: string]: Page } = {
    login: LoginPage
}

Given(/^I am on the (\w+) page$/, async (page) => {
    await pages[page].open(page)
});

When(/^I login with username "([^"]*)" and password "([^"]*)"$/, async (username, password) => {
    await LoginPage.login(username, password)
});

Then(/^I should see a flash message saying "([^"]*)"$/, async (message) => {
    const flashAlert = await $('#flash');
    await expect(flashAlert).toBeExisting();
    await expect(flashAlert).toHaveText(expect.stringContaining(message));
});
