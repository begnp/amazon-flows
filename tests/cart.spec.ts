import { test } from '@playwright/test'

import { ProductsPage } from './support/pages/cart'
import { ProductModel } from './fixtures/product.model'
import data from './fixtures/products.json'


test('adiciona 2 livros em oferta ao carrinho e verifica ao final', async ({ page }) => {

    const product1 = data.livro1 as ProductModel
    const product2 = data.livro2 as ProductModel

    const productsPage: ProductsPage = new ProductsPage(page)

    await productsPage.addProductToCart(product1)
    await productsPage.checkCart(product1)

    await productsPage.addProductToCart(product2)
    await productsPage.checkCart(product2)

})

test('adiciona até 9 unidades do mesmo produto no carrinho e confere a quantidade', async ({ page }) => {

    const product = data.eletronico2 as ProductModel

    const productsPage: ProductsPage = new ProductsPage(page)

    const n: number = 9

    await productsPage.addQuantityToCart(product, n)

    await productsPage.checkQuantityCart(product, n)

})

test('alerta de produto com quantidade limitada para compra', async ({ page }) => {

    const product = data.livro1 as ProductModel

    const productsPage: ProductsPage = new ProductsPage(page)

    await productsPage.addProductToCart(product)

    for (let i = 0; i < 3; i++) {
        await productsPage.addProductToCart(product)
        await productsPage.checkAlert('Não foi possível adicionar o item ao carrinho')
    }

    await productsPage.checkQuantityCart(product, 1)

})

test('verifica o calculo do valor total', async ({ page }) => {

    const product1 = data.esportivo1 as ProductModel
    const product2 = data.esportivo2 as ProductModel

    const productsPage: ProductsPage = new ProductsPage(page)

    await productsPage.addProductToCart(product1)

    await productsPage.addProductToCart(product2)

    await productsPage.checkTotal()

})

// test ('retira itens do carrinho e salva para mais tarde', ({page}) => {})
