/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const TodosController = () => import('#controllers/todos_controller')
import router from '@adonisjs/core/services/router'

// router.on('/').renderInertia('home')

router.get('/', [TodosController, 'index']).as('todos.index')
router.post('/todos', [TodosController, 'store']).as('todos.store')
router.patch('/todos/:id/toggle', [TodosController, 'toggle']).as('todos.toggle')
router.delete('/todos/:id', [TodosController, 'destroy']).as('todos.destroy')
