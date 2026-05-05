import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo as BelongsToRelation, HasMany as HasManyRelation } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import Category from './category.js'
import Bookmark from './bookmark.js'

export default class Link extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare categoryId: number

  @column()
  declare title: string

  @column()
  declare url: string

  @column()
  declare description: string

  @column()
  declare views: number

  @belongsTo(() => User)
  declare user: BelongsToRelation<typeof User>

  @belongsTo(() => Category)
  declare category: BelongsToRelation<typeof Category>

  @hasMany(() => Bookmark)
  declare bookmarks: HasManyRelation<typeof Bookmark>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
