import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Platform from '#models/platform'
import Category from '#models/category'
import Link from '#models/link'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class extends BaseSeeder {
  async run() {
    // Create a test user
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: await hash.make('password123')
    })

    // Create platforms
    const instagram = await Platform.create({
      name: 'Instagram',
      icon: '📷',
      color: '#E4405F',
      description: 'Photos & Stories',
      isActive: true
    })

    const youtube = await Platform.create({
      name: 'YouTube',
      icon: '📺',
      color: '#FF0000',
      description: 'Videos & Entertainment',
      isActive: true
    })

    const telegram = await Platform.create({
      name: 'Telegram',
      icon: '✈️',
      color: '#0088CC',
      description: 'Messaging & Groups',
      isActive: true
    })

    // Create categories for Instagram
    const sportsCategory = await Category.create({
      name: 'Sports',
      icon: '⚽',
      color: '#FF6B6B',
      platformId: instagram.id
    })

    const loveCategory = await Category.create({
      name: 'Love',
      icon: '💕',
      color: '#FF8E8E',
      platformId: instagram.id
    })

    const techCategory = await Category.create({
      name: 'Technology',
      icon: '💻',
      color: '#4ECDC4',
      platformId: instagram.id
    })

    // Create categories for YouTube
    const gamingCategory = await Category.create({
      name: 'Gaming',
      icon: '🎮',
      color: '#45B7D1',
      platformId: youtube.id
    })

    // Create sample links
    await Link.create({
      title: 'Amazing Sports Highlights',
      description: 'Best sports moments from around the world',
      url: 'https://instagram.com/p/example1',
      platformId: instagram.id,
      categoryId: sportsCategory.id,
      userId: user.id,
      likes: 1250,
      views: 15000,
      isActive: true
    })

    await Link.create({
      title: 'Love Story Compilation',
      description: 'Beautiful love stories and moments',
      url: 'https://instagram.com/p/example2',
      platformId: instagram.id,
      categoryId: loveCategory.id,
      userId: user.id,
      likes: 567,
      views: 8500,
      isActive: true
    })

    await Link.create({
      title: 'Tech Tutorial Series',
      description: 'Learn the latest in technology',
      url: 'https://youtube.com/watch?v=example3',
      platformId: youtube.id,
      categoryId: techCategory.id,
      userId: user.id,
      likes: 890,
      views: 12000,
      isActive: true
    })
  }
}
