import { Page, expect } from "@playwright/test"
import { ProductModel } from "../../../fixtures/product.model"

export class SearchPage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async search(product: ProductModel) {
        await this.page.goto('/')

        const searchTextBox = this.page.locator('input[id="twotabsearchtextbox"]')
        await searchTextBox.fill(product.name)
        await searchTextBox.press('Enter')
    }

    async checkResult(product: ProductModel) {
        const target = this.page.locator('div[data-cel-widget="search_result_2"]')
        // const target = this.page.locator('div[class*="search-results"]')
        await expect(target).toContainText(product.name, { ignoreCase: true })
    }
}
