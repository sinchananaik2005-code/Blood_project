const webpack = require("webpack");

// module.exports = function override(config) {
//   const fallback = config.resolve.fallback || {};
//   Object.assign(fallback, {
//     http: require.resolve("stream-http"),
//     // Add others here if needed (e.g., "https": require.resolve("https-browserify"))
//   });
//   config.resolve.fallback = fallback;
//   return config;
// };

// module.exports = function override(config) {
//   config.resolve.fallback = {
//     ...config.resolve.fallback,
//     http: require.resolve("stream-http"),
//   };
//   return config;
// }

module.exports = function override(config) {
  const fallback = config.resolve.fallback || {};
  Object.assign(fallback, {
    url: require.resolve("url"),
    http: require.resolve("stream-http"),
  });
  config.resolve.fallback = fallback;
  return config;
};
