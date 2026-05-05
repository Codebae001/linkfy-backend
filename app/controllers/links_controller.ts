import type { HttpContext } from '@adonisjs/core/http'
import Link from '#models/link'
import Category from '#models/category'
import User from '#models/user'

function normalizePhoneCountryCode(value: unknown): string | null {
  if (value === undefined || value === null) return null
  const s = String(value).trim()
  if (!s) return null
  if (s.startsWith('+')) return s
  if (/^\d+$/.test(s)) return `+${s}`
  return s
}

function normalizePhoneNumber(value: unknown): string | null {
  if (value === undefined || value === null) return null
  const s = String(value).trim().replace(/\s+/g, ' ')
  return s.length ? s : null
}

export default class LinksController {
  public async index({ request, response, params }: HttpContext) {
    const sortBy = request.input('sortBy')
    const query = Link.query()
      .preload('category')
      .preload('user')
      .orderBy(sortBy === 'views' ? 'views' : 'createdAt', 'desc')

    // Filter by category
    if (request.input('categoryId')) {
      query.where('categoryId', request.input('categoryId'))
    }

    if (params.id) {
      query.where('userId', params.id)
    }

    // Search by title or description
    if (request.input('search')) {
      const searchTerm = request.input('search')
      query.where((builder) => {
        builder
          .where('title', 'like', `%${searchTerm}%`)
          .orWhere('description', 'like', `%${searchTerm}%`)
      })
    }

    const links = await query
    return response.ok({ links })
  }

  public async store({ request, response }: HttpContext) {
    const data = request.only(['title', 'description', 'url', 'categoryId', 'userId', 'userData'])
    
    // Verify category exists
    await Category.findOrFail(data.categoryId)
    
    // Check if URL already exists
    const existingLink = await Link.findBy('url', data.url)
    if (existingLink) {
      return response.badRequest({
        message: 'A link with this URL already exists',
        error: 'URL_DUPLICATE'
      })
    }
    
    let userId = data.userId

    if (userId) {
      const existingUser = await User.find(userId)
      if (existingUser && existingUser.canPost === false) {
        return response.forbidden({
          message:
            existingUser.warningMessage ||
            'This user is temporarily limited from posting new links.',
          error: 'USER_LIMITED',
          warningLevel: existingUser.warningLevel || 0,
        })
      }
    }
    
    // If userData is provided, create or find user
    if (data.userData && !userId) {
      const ud = data.userData as Record<string, unknown>
      const name = String(ud.name ?? '').trim()
      const email = String(ud.email ?? '').trim()
      const countryRaw = ud.country
      const country =
        typeof countryRaw === 'string' && countryRaw.trim()
          ? countryRaw.trim()
          : null
      const phoneCountryCode = normalizePhoneCountryCode(ud.phoneCountryCode)
      const phoneNumber = normalizePhoneNumber(ud.phoneNumber)

      if (!name || !email) {
        return response.badRequest({ message: 'userData.name and userData.email are required' })
      }

      // Check if user already exists by email
      let user = await User.findBy('email', email)

      if (!user) {
        user = await User.create({
          name,
          email,
          password: 'temp_password',
          country,
          phoneCountryCode,
          phoneNumber,
        })
      } else {
        if (country) user.country = country
        if (phoneCountryCode) user.phoneCountryCode = phoneCountryCode
        if (phoneNumber) user.phoneNumber = phoneNumber
        if (country || phoneCountryCode || phoneNumber) {
          await user.save()
        }
      }

      if (user.canPost === false) {
        return response.forbidden({
          message:
            user.warningMessage ||
            'Your account is temporarily limited from posting new links.',
          error: 'USER_LIMITED',
          warningLevel: user.warningLevel || 0,
        })
      }

      userId = user.id
    }
    
    // Create the link
    const linkData = {
      title: data.title,
      description: data.description,
      url: data.url,
      categoryId: data.categoryId,
      userId: userId
    }
    
    const link = await Link.create(linkData)
    await link.load('category')
    await link.load('user')
    
    return response.created(link)
  }

  public async show({ params, response }: HttpContext) {
    const link = await Link.findOrFail(params.id)
    await link.load('category')
    await link.load('user')
    
    return response.ok(link)
  }

  public async update({ params, request, response }: HttpContext) {
    const link = await Link.findOrFail(params.id)
    const data = request.only(['title', 'description', 'url', 'categoryId'])
    
    // Verify category exists if being updated
    if (data.categoryId) {
      await Category.findOrFail(data.categoryId)
    }
    
    // Check if URL already exists (excluding current link)
    if (data.url && data.url !== link.url) {
      const existingLink = await Link.query()
        .where('url', data.url)
        .where('id', '!=', link.id)
        .first()
      
      if (existingLink) {
        return response.badRequest({
          message: 'A link with this URL already exists',
          error: 'URL_DUPLICATE'
        })
      }
    }
    
    link.merge(data)
    await link.save()
    await link.load('category')
    await link.load('user')
    
    return response.ok(link)
  }

  public async destroy({ params, response }: HttpContext) {
    const link = await Link.findOrFail(params.id)
    await link.delete()
    
    return response.noContent()
  }

  public async incrementViews({ params, response }: HttpContext) {
    const link = await Link.findOrFail(params.id)
    link.views = (link.views || 0) + 1
    await link.save()
    return response.ok({ id: link.id, views: link.views })
  }
}
