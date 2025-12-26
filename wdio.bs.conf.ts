import { config as baseConfig } from './wdio.conf';

export const config = {
    ...baseConfig,
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    services: ['browserstack'],
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Google Pixel 3',
        'appium:os_version': '9.0',
        'appium:app': 'bs://<hashed-app-id>', // Placeholder
        'bstack:options': {
            projectName: 'Mobile Framework',
            buildName: 'build-1',
            sessionName: 'BStack Test'
        }
    }]
};
