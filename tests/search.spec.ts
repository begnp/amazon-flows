import { test, expect } from "@playwright/test"


test.only('utiliza a barra de pesquisa para encontrar produtos', async ({ page }) => {

    const productName: string = 'echo dot'
    await page.goto('/')

    const searchTextBox = page.locator('input[id="twotabsearchtextbox"]')
    await searchTextBox.fill(productName)

    await searchTextBox.press('Enter')

    const product = page.locator('div[data-cel-widget="search_result_2"]')

    await expect(product).toContainText(productName, { ignoreCase: true })

})
