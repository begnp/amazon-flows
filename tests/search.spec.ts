import { test, expect } from "@playwright/test"

import { SearchPage } from "./support/pages/search"
import { ProductModel } from "./fixtures/product.model"
import data from './fixtures/products.json'

test('utiliza a barra de pesquisa para encontrar produtos e verifica os resultados', async ({ page }) => {

    const product = data.eletronico1 as ProductModel

    const searchPage: SearchPage = new SearchPage(page)

    await searchPage.search(product)
    await searchPage.checkResult(product)

})
