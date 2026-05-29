'use strict';

const { DECIMAL } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stock_item_warehouse', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      warehouse: {
        type : Sequelize.STRING,
        allowNull : true
      },
      balance: {
        type : Sequelize.TEXT('long'),
        allowNull : true
      },
      quantityAll : {
        type: Sequelize.STRING,
        allowNull : true
      },
      balanceUnit : {
        type: Sequelize.STRING
      },
      currencyCode : {
        type: Sequelize.STRING
      },
      cogs : {
        type: Sequelize.STRING,
        allowNull: true
      },
      costOfValue : {
        type: Sequelize.STRING,
        allowNull: true
      },
      stockItemDatabaseId : {
        type: Sequelize.INTEGER,
        references : {
          key : 'id',
          model : 'stock_item_database'
        },
        onDelete : 'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('stock_item_warehouse');
  }
};
