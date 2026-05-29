'use strict';

const { DECIMAL } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stock_item_database', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      database: {
        type : Sequelize.STRING,
        allowNull : true
      },
      quantityAll : {
        type: Sequelize.STRING
      },
      currencyCode : {
        type: Sequelize.STRING
      },
      cogs : {
        type: Sequelize.DECIMAL(15,2),
        allowNull: true
      },
      costOfValue : {
        type: Sequelize.DECIMAL(15,2),
        allowNull: true
      },
      stockItemDetailId : {
        type: Sequelize.INTEGER,
        references : {
          key : 'id',
          model : 'stock_item_detail'
        },
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('stock_item_database');
  }
};
