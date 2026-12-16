import { Page, expect } from "@playwright/test"
import { ProductModel } from "../../../fixtures/product.model"

export class ProductsPage {

    readonly page: Page
    private _total: number

    constructor(page: Page) {
        this.page = page
        this._total = 0
    }

    get total(): number {
        return this._total
    }

    async addProductToCart(product: ProductModel) {
        // Página do produto
        await this.page.goto(product.url)
        
        // Adiciona ao carrinho
        await this.page.click('input[id="add-to-cart-button"]')

        this._total += product.price
    }

    async addQuantityToCart(product: ProductModel, quantity: number) {
        // Página do produto
        await this.page.goto(product.url)

        // Seleciona a quantidade
        await this.page.locator('select[id="quantity"]').selectOption(`${quantity}`)
        
        // Adiciona ao carrinho
        await this.page.click('input[id="add-to-cart-button"]')

        this._total += product.price * quantity
    }

    async checkCart(product: ProductModel) {
        // Vai ao carrinho
        await this.page.goto('/')
        await this.page.click('a[id="nav-cart"]')
        const target = this.page.locator('div[id="sc-active-cart"]')
        
        await expect(target).toContainText(product.name)
    }

    async checkQuantityCart(product: ProductModel, quantity: number) {
        // Vai ao carrinho
        await this.page.goto('/')
        await this.page.click('a[id="nav-cart"]')

        const target = this.page.locator('span[data-a-selector="inner-value"]')
        await expect(target).toHaveText(`${quantity}`)
    }

    async checkTotal() {
        // Vai ao carrinho
        await this.page.goto('/')
        await this.page.click('a[id="nav-cart"]')

        // Converte total em string e substitui ponto por vírgula 
        let totalString: string = `${this.total}`
        totalString = totalString.replace('.', ',')

        const target = this.page.locator('span[id*="sc-subtotal-amount"]')
        await expect(target).toContainText(totalString)
    }

    async checkAlert(message: string) {
        const alert = this.page.locator('//*[contains(@id, "MSG_FAILURE")]')
        await expect(alert).toContainText(message)
    }

}