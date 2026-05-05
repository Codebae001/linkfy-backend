import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'links'

  async up() {
    const hasViews = await this.db.schema.hasColumn(this.tableName, 'views')
    if (!hasViews) {
      this.schema.alterTable(this.tableName, (table) => {
        table.integer('views').notNullable().defaultTo(0)
      })
    }
  }

  async down() {
    const hasViews = await this.db.schema.hasColumn(this.tableName, 'views')
    if (hasViews) {
      this.schema.alterTable(this.tableName, (table) => {
        table.dropColumn('views')
      })
    }
  }
}
