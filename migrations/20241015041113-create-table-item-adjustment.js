'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('item_adjustment', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      number : {
        type : Sequelize.STRING,
        allowNull : true
      },
      adjustmentAccountNo : {
        type : Sequelize.STRING,
        allowNull : true
      },
      transDate: {
        type: Sequelize.STRING,
        allowNull: true
      },
      branchId: {
        type: Sequelize.STRING,
        allowNull: true
      },
      branchName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      description: {
        type: Sequelize.STRING,
        allowNull: true
      },
      status : {
        type : Sequelize.INTEGER
      },
      error_status : {
        type : Sequelize.TEXT('long')
      },
      botName : {
        type : Sequelize.STRING
      },
      currencyCode : {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATE
      },
      itemAdjustmentGroupId : {
        type : INTEGER,
        references: {
          id : 'id',
          model : 'item_adjustment_group'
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
    await queryInterface.dropTable('item_adjustment');
  }
};
