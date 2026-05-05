import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany as HasManyRelation } from '@adonisjs/lucid/types/relations'
import Link from './link.js'
import Bookmark from './bookmark.js'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string // Changed from 'username' to 'name' to match database

  @column()
  declare email: string

  @column()
  declare country: string | null

  @column({ columnName: 'phone_country_code' })
  declare phoneCountryCode: string | null

  @column({ columnName: 'phone_number' })
  declare phoneNumber: string | null

  @column()
  declare password: string

  @column({ columnName: 'can_post' })
  declare canPost: boolean

  @column({ columnName: 'promoted' })
  declare promoted: boolean

  @column({ columnName: 'warning_level' })
  declare warningLevel: number

  @column({ columnName: 'warning_message' })
  declare warningMessage: string | null

  @hasMany(() => Link)
  declare links: HasManyRelation<typeof Link>

  @hasMany(() => Bookmark)
  declare bookmarks: HasManyRelation<typeof Bookmark>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
