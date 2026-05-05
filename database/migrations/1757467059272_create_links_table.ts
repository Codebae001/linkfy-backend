import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'links'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('title')
      table.text('description')
      table.string('url')
      table.integer('platform_id').unsigned().references('id').inTable('platforms')
      table.integer('category_id').unsigned().references('id').inTable('categories')
      table.integer('user_id').unsigned().references('id').inTable('users')
      table.integer('likes').defaultTo(0)
      table.integer('views').defaultTo(0)
      table.boolean('is_active').defaultTo(true)

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
