import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class UsersController {
  public async index({ response }: HttpContext) {
    const users = await User.query()
      .preload('links', (query) => {
        query
          .orderBy('createdAt', 'desc')
          .preload('category', (cq) => {
            cq.preload('platform')
          })
      })
      .orderBy('createdAt', 'desc')

    return response.ok({ users })
  }

  public async show({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.id)
    await user.load('links', (query) => {
      query
        .orderBy('createdAt', 'desc')
        .preload('category', (cq) => {
          cq.preload('platform')
        })
    })
    return response.ok(user)
  }

  public async updateModeration({ params, request, response }: HttpContext) {
    const user = await User.findOrFail(params.id)
    const data = request.only([
      'canPost',
      'promoted',
      'warningLevel',
      'warningMessage',
    ])

    const warningLevel =
      typeof data.warningLevel === 'number'
        ? Math.max(0, Math.min(10, data.warningLevel))
        : user.warningLevel

    user.merge({
      canPost:
        typeof data.canPost === 'boolean' ? data.canPost : user.canPost,
      promoted:
        typeof data.promoted === 'boolean' ? data.promoted : user.promoted,
      warningLevel,
      warningMessage:
        typeof data.warningMessage === 'string'
          ? data.warningMessage.trim() || null
          : user.warningMessage,
    })

    await user.save()
    await user.load('links', (query) => {
      query
        .orderBy('createdAt', 'desc')
        .preload('category', (cq) => {
          cq.preload('platform')
        })
    })

    return response.ok(user)
  }
}
