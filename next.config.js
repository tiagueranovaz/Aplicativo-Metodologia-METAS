/** @type {import('next').NextConfig} */
const { WorkboxWebpackPlugin } = require('workbox-webpack-plugin');
const path = require('path');

const nextConfig = {
  webpack: (config, { isServer, dev }) => {
    if (!isServer && !dev) {
      config.plugins.push(
        new WorkboxWebpackPlugin.InjectManifest({
          swSrc: path.join(__dirname, 'src', 'lib', 'sw.js'),
          swDest: path.join(__dirname, 'public', 'sw.js'),
          // Exclude manifest files from precaching
          exclude: [/\.map$/, /manifest.*\.js$/],
        })
      );
    }
    return config;
  },
};

module.exports = nextConfig;
