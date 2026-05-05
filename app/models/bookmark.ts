import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo as BelongsToRelation } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import Link from './link.js'

export default class Bookmark extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare linkId: number

  @belongsTo(() => User)
  declare user: BelongsToRelation<typeof User>

  @belongsTo(() => Link)
  declare link: BelongsToRelation<typeof Link>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
