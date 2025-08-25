import { test, expect } from '@playwright/test'
import { TodoPage } from '../pages/todo-page'

let todoPage: TodoPage

test.beforeEach(async ({ page }) => {
  todoPage = new TodoPage(page)
  await todoPage.openPage()
});

test('create one item', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await expect(todoPage.todoItemLabel).toBeVisible()
});

test('create two items', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.createTodoItem('Test Todo item 2')
  await todoPage.countTodoItems(2)
})

test('create one item and activate it', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.activateTodoItem()
})

test('create one item and delete it', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.deleteTodoItem()
})

test('create two items, activate one and then click Clear completed', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.activateTodoItem()
  await todoPage.createTodoItem('Test Todo item 2')
  await todoPage.countTodoItems(2)
  await todoPage.clearCompletedItems()
  await todoPage.countTodoItems(1)
})

test('create two items, activate one and then click Completed', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.activateTodoItem()
  await todoPage.createTodoItem('Test Todo item 2')
  await todoPage.countTodoItems(2)
  await todoPage.viewCompletedItems()
  await todoPage.countTodoItems(1)
})

test('create two items, activate one and then click Active', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.activateTodoItem()
  await todoPage.createTodoItem('Test Todo item 2')
  await todoPage.countTodoItems(2)
  await todoPage.viewActiveItems()
  await todoPage.countTodoItems(1)
})

test('create two items, activate one, click Active and then click All', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.activateTodoItem()
  await todoPage.createTodoItem('Test Todo item 2')
  await todoPage.countTodoItems(2)
  await todoPage.viewActiveItems()
  await todoPage.countTodoItems(1)
  await todoPage.viewAllItems()
  await todoPage.countTodoItems(2)
})

test('create one item and rename it', async ({ page }) => {
  await todoPage.createTodoItem('Test Todo item 1')
  await todoPage.changeTodoItemName('Test Todo item 2')
});