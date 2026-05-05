import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'platforms'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('icon')
      table.string('color')
      table.string('description')
      table.boolean('is_active').defaultTo(true)
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('icon')
      table.dropColumn('color')
      table.dropColumn('description')
      table.dropColumn('is_active')
    })
  }
}
