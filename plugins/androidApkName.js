const {withAppBuildGradle} = require('expo/config-plugins');

const slugify = name => name.trim().toLowerCase().replace(/\s+/g, '-');

const getApkNameBlock = appName => `
android.applicationVariants.all { variant ->
    if (variant.buildType.name == 'release') {
        variant.outputs.all {
            outputFileName = "${slugify(appName)}-\${variant.versionName}-release.apk"
        }
    }
}
`;

module.exports = config =>
    withAppBuildGradle(config, config => {
        if (!config.modResults.contents.includes('outputFileName')) {
            config.modResults.contents += getApkNameBlock(config.name);
        }
        return config;
    });
