import { test, expect } from '@playwright/test'


test('adiciona até 9 itens no carrinho e confere a quantidade', async ({ page }) => {

    const x: number = 9
    await page.goto('https://a.co/d/0aDhhzJp')

    await page.locator('select[id="quantity"]').selectOption(`${x}`)

    await page.click('input[id="add-to-cart-button"]')

    await page.click('a[id="nav-cart"]')

    const target = page.locator('span[data-a-selector="inner-value"]')
    await expect(target).toHaveText(`${x}`)

})
