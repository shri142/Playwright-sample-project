// const { expect, test } = require('@playwright/test');

// test('BStackDemo test add to cart', async ({ page }) => {
//   // visit the site
//   await page.goto('https://bstackdemo.com/');

//   // get name of product we want to add to cart\
//   const productToAdd = await page.locator('#\\33  > p').textContent();

//   // click on add to cart
//   await page.click('#\\33 > .shelf-item__buy-btn');

//   // get name of item in cart
//   const productInCart = await page.textContent('#__next > div > div > div.float-cart.float-cart--open > div.float-cart__content > div.float-cart__shelf-container > div > div.shelf-item__details > p.title');
  
//   // check if product in cart is same as one added
//   expect(productInCart).toEqual(productToAdd);
// });
const { test, expect } = require('@playwright/test');

test('verify Basic Authentication', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/basic_auth');
  const successMsg = await page.textContent('p');
  expect(successMsg).toContain('Congratulations');
});