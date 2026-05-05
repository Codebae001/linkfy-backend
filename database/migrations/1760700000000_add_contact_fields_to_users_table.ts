import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('country').nullable()
      table.string('phone_country_code', 16).nullable()
      table.string('phone_number', 32).nullable()
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('country')
      table.dropColumn('phone_country_code')
      table.dropColumn('phone_number')
    })
  }
}
