class CreateLinks < ActiveRecord::Migration[8.1]
  def change
    create_table :links do |t|
      t.string :code, null: false
      t.string :destination, null: false
      t.integer :visits, null: false
      t.boolean :enabled, null: false
      t.timestamps
    end

  end
end
