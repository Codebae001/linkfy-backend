import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/category'
import Link from '#models/link'

export default class CategoriesController {
  public async byPlatform({ params, response }: HttpContext) {
    const categories = await Category.query()
      .where('platformId', params.id)
      .preload('platform')
      .orderBy('name', 'asc')
    
    return response.ok({ categories })
  }

  public async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'description', 'platformId'])
    
    const category = await Category.create(data)
    await category.load('platform')
    
    return response.created(category)
  }

  public async links({ params, response }: HttpContext) {
    const links = await Link.query()
      .where('categoryId', params.id)
      .preload('category')
      .preload('user')
      .orderBy('createdAt', 'desc')
    
    return response.ok({ links })
  }

  public async update({ params, request, response }: HttpContext) {
    const category = await Category.findOrFail(params.id)
    const data = request.only(['name', 'description'])

    category.merge(data)
    await category.save()
    await category.load('platform')

    return response.ok(category)
  }

  public async destroy({ params, response }: HttpContext) {
    const category = await Category.findOrFail(params.id)
    await category.delete()
    return response.noContent()
  }
}
