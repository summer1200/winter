
module.exports = function (api) {
  api.cache(false);
  return {
    presets: ['module:metro-react-native-babel-preset'],
    plugins: [['module:react-native-dotenv', {
      envName: 'APP_ENV',
      moduleName: '@env',
      path: '.env',
      // path: '.env.dev',
      // path: '.env.test',
      // 'allowlist': [
      //   'API_URL',
      //   'API_TOKEN',
      // ],
      // blocklist: [
      //   'BLOCK_LIST'
      // ],
      // 'allowUndefined': true,
    }], 'react-native-reanimated/plugin',]
  };
};
