import { expect, Locator, Page, test } from '@playwright/test'

export class TodoPage {
    readonly page: Page
    readonly url: string
    readonly header: Locator
    readonly textInputField: Locator
    readonly todoItemLabel: Locator
    readonly todoItemToggle: Locator
    readonly todoItem: Locator
    readonly todoItemDeleteButton: Locator
    readonly clearCompletedTodoItem: Locator
    readonly completedButton: Locator
    readonly activeButton: Locator
    readonly allButton: Locator
    readonly changeItemNameField: Locator

    constructor(page: Page) {
        this.page = page
        this.url = 'https://todo-app.tallinn-learning.ee//'
        this.header = page.getByRole('heading', { name: 'todos' })
        this.textInputField = page.getByTestId('text-input')
        this.todoItemLabel = page.getByTestId('todo-item-label')
        this.todoItemToggle = page.getByTestId('todo-item-toggle')
        this.todoItem = page.getByTestId('todo-item')
        this.todoItemDeleteButton = page.getByTestId('todo-item-button')
        this.clearCompletedTodoItem = page.getByText('Clear completed')
        this.completedButton = page.getByRole('link', { name: 'Completed'})
        this.activeButton = page.getByRole('link', { name: 'Active'})
        this.allButton = page.getByRole('link', { name: 'All'})
        this.changeItemNameField = page.getByTestId('todo-item').getByTestId('text-input')
    }

    async openPage() {
        await this.page.goto(this.url)
        await expect(this.header).toBeVisible()
    }

    async createTodoItem(todoItemName) {
        await this.textInputField.fill(todoItemName)
        await this.textInputField.press('Enter')
    }

    async countTodoItems(expectedNumber) {
        const todoItemsNumber = await this.todoItemLabel.count()
        expect(todoItemsNumber).toBe(expectedNumber)
    }

    async activateTodoItem() {
        await this.todoItemToggle.click()
        await expect(this.todoItem).toHaveClass('completed')
    }

    async deleteTodoItem() {
        await this.todoItemLabel.hover()
        await this.todoItemDeleteButton.click()
        await expect(this.todoItemLabel).not.toBeVisible()
    }

    async clearCompletedItems() {
        await this.clearCompletedTodoItem.click()
    }

    async viewCompletedItems() {
        await this.completedButton.click()
    }

    async viewActiveItems() {
        await this.activeButton.click()
    }

    async viewAllItems() {
        await this.allButton.click()
    }

    async changeTodoItemName(newTodoItemName) {
        await this.todoItemLabel.dblclick()
        await this.changeItemNameField.fill(newTodoItemName)
        await this.changeItemNameField.press('Enter')
        await expect(this.todoItemLabel).toHaveText(newTodoItemName)
    }
}