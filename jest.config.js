const { jestConfig } = require('@salesforce/sfdx-lwc-jest/config');

module.exports = {
    ...jestConfig,
    moduleNameMapper: {
        ...jestConfig.moduleNameMapper,
        '^c/distributionTheme$':
            '<rootDir>/force-app/main/default/lwc/distributionTheme/distributionTheme.css'
    }
};
