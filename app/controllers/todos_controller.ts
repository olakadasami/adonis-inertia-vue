import Todo from '#models/todo'
import type { HttpContext } from '@adonisjs/core/http'

export default class TodosController {
  async index({ inertia }: HttpContext) {
    const todos = await Todo.query().orderBy('completed', 'asc').orderBy('updatedAt', 'asc')
    return inertia.render('todos/index', { todos })
  }

  async toggle({ params, response }: HttpContext) {
    const todo = await Todo.findOrFail(params.id)
    todo.completed = !todo.completed
    await todo.save()
    return response.redirect().toRoute('todos.index')
  }

  async store({ request, response }: HttpContext) {
    const title = request.input('title')

    if (!title || title.trim() === '') {
      return response.redirect().toRoute('todos.index')
    }
    await Todo.create({ title: title.trim(), completed: false })
    return response.redirect().toRoute('todos.index')
  }

  async destroy({ params, response }: HttpContext) {
    const todo = await Todo.findOrFail(params.id)
    await todo.delete()
    return response.redirect().toRoute('todos.index')
  }
}
