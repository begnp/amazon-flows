import { test, expect } from "@playwright/test"

import { ProductModel } from "./fixtures/product.model"
import data from './fixtures/products.json'

test.only('utiliza a barra de pesquisa para encontrar produtos', async ({ page }) => {

    const product = data.eletronico2 as ProductModel

    await page.goto('/')

    const searchTextBox = page.locator('input[id="twotabsearchtextbox"]')
    await searchTextBox.fill(product.name)

    await searchTextBox.press('Enter')

    const target = page.locator('div[data-cel-widget="search_result_2"]')

    await expect(target).toContainText(product.name, { ignoreCase: true })

})
