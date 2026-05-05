exports.config = {
  framework: "jasmine",
  directConnect: true,
  specs: ["spec.js"],
  capabilities: {
    browserName: "chrome",
    chromeOptions: {
      args: ["--ignore-certificate-errors", "--no-sandbox"],
    },
  },
  onPrepare: function () {
    browser.waitForAngularEnabled(false);
  },
};
