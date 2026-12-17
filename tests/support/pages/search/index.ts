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
        const target = this.page.locator('div[class*="s-result-list s-search-results"]')
        await expect(target).toContainText(product.name)
    }

    async selectFirstSuggestion() {
        await this.page.goto('/')
            
        const searchTextBox = this.page.locator('input[id="twotabsearchtextbox"]')
        await searchTextBox.click()

        const firstSuggestion = this.page.locator('div[id*="autocomplete-results-container"]').locator('div[id="sac-suggestion-row-1"]')
        await firstSuggestion.click()
    }
}
