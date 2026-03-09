const { verifyProductList, verifyProductQuantity } = require("./verifyProducts");

const expectedProducts = require("./products");
const receivedProducts = require("./receivedProducts");

describe("Processo de verificação de produtos no estoque", () => {

  test("UC01 - Verificar se os produtos recebidos existem na lista esperada", () => {

    const result = verifyProductList(expectedProducts, receivedProducts);

    expect(result).toBe(true);

  });


  test("UC02 - Verificar se as quantidades dos produtos estão corretas", () => {

    const result = verifyProductQuantity(expectedProducts, receivedProducts);

    expect(result).toBe(true);

  });

});