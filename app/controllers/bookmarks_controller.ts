import type { HttpContext } from '@adonisjs/core/http'
import Bookmark from '#models/bookmark'
import Link from '#models/link'

export default class BookmarksController {
  public async index({ request, response }: HttpContext) {
    const query = Bookmark.query()
      .preload('link', (linkQuery) => {
        linkQuery.preload('category').preload('user')
      })
      .preload('user')
      .orderBy('createdAt', 'desc')

    // Filter by user
    if (request.input('userId')) {
      query.where('userId', request.input('userId'))
    }

    const bookmarks = await query
    return response.ok({ bookmarks })
  }

  public async store({ params, request, response }: HttpContext) {
    const { userId } = request.only(['userId'])
    
    // Verify link exists
    await Link.findOrFail(params.linkId)
    
    // Check if bookmark already exists
    const existingBookmark = await Bookmark.query()
      .where('userId', userId)
      .where('linkId', params.linkId)
      .first()
    
    if (existingBookmark) {
      return response.badRequest({ message: 'Link already bookmarked' })
    }
    
    const bookmark = await Bookmark.create({
      userId,
      linkId: params.linkId
    })
    
    await bookmark.load('link')
    await bookmark.load('user')
    
    return response.created(bookmark)
  }

  public async destroy({ params, response }: HttpContext) {
    const bookmark = await Bookmark.findOrFail(params.id)
    await bookmark.delete()
    return response.noContent()
  }
}
