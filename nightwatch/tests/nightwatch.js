export default {
  before: function (browser) {
    browser
      .windowMaximize()
      .url("https://localhost:7049")
      .waitForElementVisible("body", 5000)
      .setValue("#UserName", "Admin")
      .setValue("#Password", "user_admin")
      .click('button[type="submit"]')
      .waitForElementVisible("body", 5000);
  },

  after: function (browser) {
    browser.end();
  },

  "Тест 1: Після логіну сторінка тегів має відображати 'Add New Tag'":
    function (browser) {
      browser
        .url("https://localhost:7049/Tags/All")
        .waitForElementVisible(".card-body span.font-weight-bold", 5000)
        .assert.textContains(".card-body span.font-weight-bold", "Add New Tag");
    },

  "Тест 2: У списку має відображатися хоча б один тег із кнопкою Edit":
    function (browser) {
      browser
        .url("https://localhost:7049/Tags/All")
        .waitForElementVisible("a.btn-outline-light.btn-sm", 5000)
        .assert.textEquals("a.btn-outline-light.btn-sm", "Edit");
    },

  "Тест 3: Картка тегу повинна мати білий колір тексту (клас text-white)":
    function (browser) {
      browser
        .url("https://localhost:7049/Tags/All")
        .waitForElementVisible(".card-title", 5000)
        .assert.cssProperty(".card-title", "color", "rgb(255, 255, 255)");
    },
};
