import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    const hasCanPost = await this.db.schema.hasColumn(this.tableName, 'can_post')
    const hasPromoted = await this.db.schema.hasColumn(this.tableName, 'promoted')
    const hasWarningLevel = await this.db.schema.hasColumn(this.tableName, 'warning_level')
    const hasWarningMessage = await this.db.schema.hasColumn(this.tableName, 'warning_message')

    this.schema.alterTable(this.tableName, (table) => {
      if (!hasCanPost) table.boolean('can_post').notNullable().defaultTo(true)
      if (!hasPromoted) table.boolean('promoted').notNullable().defaultTo(false)
      if (!hasWarningLevel) table.integer('warning_level').notNullable().defaultTo(0)
      if (!hasWarningMessage) table.string('warning_message').nullable()
    })
  }

  async down() {
    const hasCanPost = await this.db.schema.hasColumn(this.tableName, 'can_post')
    const hasPromoted = await this.db.schema.hasColumn(this.tableName, 'promoted')
    const hasWarningLevel = await this.db.schema.hasColumn(this.tableName, 'warning_level')
    const hasWarningMessage = await this.db.schema.hasColumn(this.tableName, 'warning_message')

    this.schema.alterTable(this.tableName, (table) => {
      if (hasCanPost) table.dropColumn('can_post')
      if (hasPromoted) table.dropColumn('promoted')
      if (hasWarningLevel) table.dropColumn('warning_level')
      if (hasWarningMessage) table.dropColumn('warning_message')
    })
  }
}
