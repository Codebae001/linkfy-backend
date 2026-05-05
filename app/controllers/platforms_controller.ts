import type { HttpContext } from '@adonisjs/core/http'
import Platform from '#models/platform'

export default class PlatformsController {
  public async index({ response }: HttpContext) {
    const platforms = await Platform.query()
      .preload('categories')
      .orderBy('name', 'asc')
    
    return response.ok({ platforms })
  }

  public async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'icon', 'color', 'description', 'isActive'])
    
    const platform = await Platform.create(data)
    await platform.load('categories')
    
    return response.created(platform)
  }

  public async show({ params, response }: HttpContext) {
    const platform = await Platform.findOrFail(params.id)
    await platform.load('categories')
    
    return response.ok(platform)
  }

  public async update({ params, request, response }: HttpContext) {
    const platform = await Platform.findOrFail(params.id)
    const data = request.only(['name', 'icon', 'color', 'description', 'isActive'])
    
    platform.merge(data)
    await platform.save()
    await platform.load('categories')
    
    return response.ok(platform)
  }

  public async destroy({ params, response }: HttpContext) {
    const platform = await Platform.findOrFail(params.id)
    await platform.delete()
    return response.noContent()
  }
}
