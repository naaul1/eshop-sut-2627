const expectedStatusRaw = pm.environment.get("expectedStatus");
const expectedStatus = Number(expectedStatusRaw);

pm.test("Status code matches expectedStatus", function () {
  pm.expect(
    Number.isInteger(expectedStatus),
    "Set environment variable expectedStatus to an HTTP status code"
  ).to.be.true;
  pm.response.to.have.status(expectedStatus);
});

pm.test("Response time is below 500ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(500);
});

pm.test("Content-Type is application/json", function () {
  const contentType = pm.response.headers.get("Content-Type") || "";
  pm.expect(contentType.toLowerCase()).to.include("application/json");
});

pm.test("Response schema is valid and contains no sensitive keys", function () {
  const method = pm.request.method.toUpperCase();

  if (method === "HEAD") {
    pm.expect(pm.response.text()).to.eql("");
    return;
  }

  const body = pm.response.json();

  if (pm.response.code === 200) {
    pm.expect(body).to.be.an("array");

    const requiredKeys = [
      "id",
      "name",
      "price",
      "description",
      "imageUrl",
      "category_id"
    ];

    body.forEach(function (product) {
      pm.expect(product).to.be.an("object");
      requiredKeys.forEach(function (key) {
        pm.expect(product, `product must include ${key}`).to.have.property(key);
      });

      pm.expect(Number.isInteger(product.id), "id must be an integer").to.be.true;
      pm.expect(product.name).to.be.a("string");
      pm.expect(
        Number.isInteger(product.price),
        "price must be a JSON integer"
      ).to.be.true;
      pm.expect(
        product.description === null || typeof product.description === "string"
      ).to.be.true;
      pm.expect(
        product.imageUrl === null || typeof product.imageUrl === "string"
      ).to.be.true;
      pm.expect(
        product.category_id === null || Number.isInteger(product.category_id),
        "category_id must be an integer or null"
      ).to.be.true;
    });
  } else {
    pm.expect(body).to.be.an("object");
    pm.expect(body.error, "error response must include string error").to.be.a("string");
  }

  const sensitiveKeys = new Set([
    "password",
    "password_hash",
    "reset_token",
    "token",
    "access_token",
    "refresh_token"
  ]);

  function checkNoSensitiveKeys(value, path) {
    if (Array.isArray(value)) {
      value.forEach(function (item, index) {
        checkNoSensitiveKeys(item, `${path}[${index}]`);
      });
      return;
    }

    if (value && typeof value === "object") {
      Object.keys(value).forEach(function (key) {
        pm.expect(
          sensitiveKeys.has(key.toLowerCase()),
          `sensitive key found: ${path}${key}`
        ).to.be.false;
        checkNoSensitiveKeys(value[key], `${path}${key}.`);
      });
    }
  }

  checkNoSensitiveKeys(body, "response.");
});
