import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany as HasManyRelation } from '@adonisjs/lucid/types/relations'
import Category from './category.js'

export default class Platform extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare icon: string

  @column()
  declare color: string

  @column()
  declare description: string

  @column()
  declare isActive: boolean

  @hasMany(() => Category)
  declare categories: HasManyRelation<typeof Category>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
