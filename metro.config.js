const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for tamagui
config.resolver.alias = {
  ...config.resolver.alias,
  '@': './src',
};

// For web support
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;