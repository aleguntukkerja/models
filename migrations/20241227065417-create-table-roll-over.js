'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('roll_over', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      number: {
        type: Sequelize.STRING
      },
      jobOrderNumber: {
        type: Sequelize.STRING
      },
      rollOverType: {
        type: Sequelize.ENUM(['ACCOUNT', 'ITEM'])
      },
      transDate: {
        type: Sequelize.STRING
      },
      branchId: {
        type: Sequelize.STRING
      },
      branchName: {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATE
      },
      status: {
        type: Sequelize.INTEGER
      },
      error_status: {
        type: Sequelize.TEXT('long')
      },
      botName: {
        type: Sequelize.STRING
      },
      currencyCode: {
        type: Sequelize.STRING
      },
      description : {
        type: Sequelize.TEXT('long')
      },
      rollOverGroupId: {
        type: INTEGER,
        references: {
          id: 'id',
          model: 'roll_over_group'
        },
        onDelete: 'CASCADE',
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
    await queryInterface.dropTable('roll_over');
  }
};
