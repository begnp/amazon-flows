import { Page, expect } from "@playwright/test"
import { ProductModel } from "../../../fixtures/product.model"

export class ProductsPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addProductToCart(product: ProductModel) {
        // Página do produto
        await this.page.goto(product.url)
        
        // Adiciona ao carrinho
        await this.page.click('input[id="add-to-cart-button"]')

    }

    async addQuantityToCart(product: ProductModel, quantity: number) {
        // Página do produto
        await this.page.goto(product.url)

        // Seleciona a quantidade
        await this.page.locator('select[id="quantity"]').selectOption(`${quantity}`)
        
        // Adiciona ao carrinho
        await this.page.click('input[id="add-to-cart-button"]')
    }

    async checkCart(product: ProductModel) {
        // Vai ao carrinho
        await this.page.goto('/')
        await this.page.click('a[id="nav-cart"]')
        const target = this.page.locator('div[id="sc-active-cart"]')
        // const target = this.page.locator('ul[data-name="Active Items"]')
        await expect(target).toContainText(product.name)
    }

    async checkQuantityCart(product: ProductModel, quantity: number) {
        // Vai ao carrinho
        await this.page.goto('/')
        await this.page.click('a[id="nav-cart"]')

        const target = this.page.locator('span[data-a-selector="inner-value"]')
        await expect(target).toHaveText(`${quantity}`)
    }

    async checkAlert(message: string) {
        const alert = this.page.locator('//*[contains(@id, "MSG_FAILURE")]')
        await expect(alert).toContainText(message)
    }

}