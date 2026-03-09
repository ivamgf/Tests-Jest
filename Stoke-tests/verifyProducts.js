function verifyProductList(expectedProducts, receivedProducts) {

  for (let i = 0; i < expectedProducts.length; i++) {

    const expected = expectedProducts[i];

    const received = receivedProducts.find(
      p => p.id === expected.id
    );

    if (!received) {
      return false;
    }

  }

  return true;
}


function verifyProductQuantity(expectedProducts, receivedProducts) {

  for (let i = 0; i < expectedProducts.length; i++) {

    const expected = expectedProducts[i];

    const received = receivedProducts.find(
      p => p.id === expected.id
    );

    if (!received) {
      return false;
    }

    if (received.quantity !== expected.quantity) {
      return false;
    }

  }

  return true;
}

module.exports = {
  verifyProductList,
  verifyProductQuantity
};