describe("UI Testing with Protractor", function () {
  beforeAll(function () {
    browser.get("https://localhost:7049");
    element(by.css("#UserName")).sendKeys("admin");
    element(by.css("#Password")).sendKeys("user_admin");
    element(by.css('button[type="submit"]')).click();
  });

  it("Тест 1: Сторінка тегів має відображати Add New Tag", function () {
    browser.get("https://localhost:7049/Tags/All");
    let cardBody = element(by.className("card-body"));
    expect(cardBody.getText()).toContain("Add New Tag");
  });

  it("Тест 2: Має відображатися кнопка Edit", function () {
    let editButton = element(by.css("a.btn-outline-light.btn-sm"));
    expect(editButton.isPresent()).toBe(true);
    expect(editButton.getText()).toBe("Edit");
  });

  it("Тест 3: Картка повинна мати білий колір тексту", function () {
    let cardTitle = element(by.className("card-title"));
    cardTitle.getCssValue("color").then(function (color) {
      expect(color).toMatch(/rgba\(255, 255, 255, 1\)|rgb\(255, 255, 255\)/);
    });
  });
});
