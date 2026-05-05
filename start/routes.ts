/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

// Home route
router.get('/', async () => {
  return {
    hello: 'Linkfy Backend API',
    version: '1.0.0',
  }
})

// Auth routes (public)
router.post('/auth/register', '#controllers/auth_controller.register')
router.post('/auth/login', '#controllers/auth_controller.login')

// Platform routes (protected)
router.get('/platforms', '#controllers/platforms_controller.index')
router.post('/platforms', '#controllers/platforms_controller.store')
router.get('/platforms/:id', '#controllers/platforms_controller.show')
router.put('/platforms/:id', '#controllers/platforms_controller.update')
router.delete('/platforms/:id', '#controllers/platforms_controller.destroy')

// Category routes (protected)
router.get('/platforms/:id/categories', '#controllers/categories_controller.byPlatform')
router.post('/categories', '#controllers/categories_controller.store')
router.put('/categories/:id', '#controllers/categories_controller.update')
router.delete('/categories/:id', '#controllers/categories_controller.destroy')
router.get('/categories/:id/links', '#controllers/categories_controller.links')

// Link routes (protected)
router.get('/links', '#controllers/links_controller.index')
router.post('/links', '#controllers/links_controller.store')
router.get('/links/:id', '#controllers/links_controller.show')
router.post('/links/:id/view', '#controllers/links_controller.incrementViews')
router.put('/links/:id', '#controllers/links_controller.update')
router.delete('/links/:id', '#controllers/links_controller.destroy')

// Bookmark routes (protected)
router.post('/bookmarks/:linkId', '#controllers/bookmarks_controller.store')
router.get('/bookmarks', '#controllers/bookmarks_controller.index')
router.delete('/bookmarks/:id', '#controllers/bookmarks_controller.destroy')

// User routes (protected)
router.get('/users', '#controllers/users_controller.index')
router.get('/users/:id', '#controllers/users_controller.show')
router.put('/users/:id/moderation', '#controllers/users_controller.updateModeration')
router.get('/users/:id/links', '#controllers/links_controller.index')
router.get('/users/:id/bookmarks', '#controllers/bookmarks_controller.index')
