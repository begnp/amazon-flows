import { test, expect } from '@playwright/test'

import { ProductsPage } from './support/pages/cart'
import { ProductModel } from './fixtures/product.model'
import data from './fixtures/products.json'


test('adiciona livros em oferta ao carrinho e verifica ao final', async ({ page }) => {

    const product1 = data.livro1 as ProductModel
    const product2 = data.livro2 as ProductModel
    const product3 = data.eletronico1 as ProductModel

    const productsPage: ProductsPage = new ProductsPage(page)

    await productsPage.addProductToCart(product1)
    await productsPage.checkCart(product1)
    
    await productsPage.addProductToCart(product2)
    await productsPage.checkCart(product2)
    
    await productsPage.addProductToCart(product3)
    await productsPage.checkCart(product3)

})

test('adiciona até 9 itens no carrinho e confere a quantidade', async ({ page }) => {

    const x: number = 9
    await page.goto('https://a.co/d/008GeBH3')

    await page.locator('select[id="quantity"]').selectOption(`${x}`)

    await page.click('input[id="add-to-cart-button"]')

    await page.click('a[id="nav-cart"]')

    const target = page.locator('span[data-a-selector="inner-value"]')
    await expect(target).toHaveText(`${x}`)

})

// test('aviso de produto com quantidade limitada de compra', async ({ page }) => {

// })
