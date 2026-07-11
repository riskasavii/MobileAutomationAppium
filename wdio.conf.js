const path = require('path');

exports.config = {
    runner: 'local',
    port: 4723, 
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [
    ],
    maxInstances: 10,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:platformVersion': '11',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(__dirname, 'app', 'sauce-labs.2.7.1.apk'),
        'appium:appWaitActivity': '*',
        'appium:autoGrantPermissions': true,

        'appium:noReset': false,
        'appium:fullReset': true,
        
        'appium:adbExecTimeout': 60000, 
        'appium:uiautomator2ServerLaunchTimeout': 90000,

        'appium:newCommandTimeout': 3000

    }],
    logLevel: 'info',
    bail: 0,
 
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    // Pastikan framework yang digunakan adalah mocha
    framework: 'mocha',
    
    // Tambahkan/Ubah nilai timeout di dalam mochaOpts ini
    mochaOpts: {
        ui: 'bdd',
        timeout: 180000 // <-- Ubah menjadi 180000 ms (3 menit)
    },
}