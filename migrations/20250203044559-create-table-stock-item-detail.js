'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stock_item_detail', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      itemNo: {
        allowNull: true,
        type: Sequelize.STRING
      },
      itemName: {
        allowNull: true,
        type: Sequelize.STRING
      },
      databaseList: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      quantityAll: {
        allowNull: true,
        type: Sequelize.STRING
      },
      currencyCode: {
        allowNull: true,
        type: Sequelize.STRING
      },
      cogs : {
        allowNull: true,
        type: Sequelize.DECIMAL(15, 2)
      },
      costOfValue : {
        allowNull: true,
        type: Sequelize.DECIMAL(15, 2)
      },
      stockItemGroupId : {
        type : Sequelize.INTEGER,
        references : {
          key : 'id',
          model : 'stock_item_group'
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
    await queryInterface.dropTable('stock_item_detail');
  }
};
