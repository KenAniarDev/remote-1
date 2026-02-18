export default {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
    "postcss-prefix-selector": {
      prefix: ".remote",
      transform: function (prefix, selector, prefixedSelector) {
        // Don't prefix :root or html/body selectors
        if (selector.match(/^(html|body|:root)/)) {
          return selector;
        }
        return prefixedSelector;
      },
    },
  },
};
