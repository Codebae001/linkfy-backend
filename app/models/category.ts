import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo as BelongsToRelation, HasMany as HasManyRelation } from '@adonisjs/lucid/types/relations'
import Platform from './platform.js'
import Link from './link.js'

export default class Category extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare platformId: number

  @column()
  declare name: string

  @column()
  declare description: string

  @belongsTo(() => Platform)
  declare platform: BelongsToRelation<typeof Platform>

  @hasMany(() => Link)
  declare links: HasManyRelation<typeof Link>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
