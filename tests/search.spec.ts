import { test, expect } from "@playwright/test"

import { SearchPage } from "./support/pages/search"
import { ProductModel } from "./fixtures/product.model"
import data from './fixtures/products.json'


let searchPage: SearchPage

test.beforeEach(({ page }) => {
    searchPage = new SearchPage(page)
})

test('utiliza a barra de pesquisa para encontrar produtos e verifica os resultados', async ({ page }) => {

    const product = data.eletronico1 as ProductModel

    await searchPage.search(product)
    await searchPage.checkResult(product)

})

test('verifica o uso da pesquisa mais recente para encontrar um produto', async ({ page }) => {

    const product: ProductModel = data.eletronico2 as ProductModel

    await searchPage.search(product)

    await searchPage.selectFirstSuggestion()

    await searchPage.checkResult(product)

})
