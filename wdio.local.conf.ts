import { config as baseConfig } from './wdio.conf';

export const config = {
    ...baseConfig,
    services: [['appium', {
        args: {
            address: 'localhost',
            port: 4723
        },
        logPath: './'
    }]],
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        'appium:automationName': 'UiAutomator2',
        'appium:app': './apps/android-app.apk', // Placeholder
        'appium:newCommandTimeout': 240,
    }]
};
