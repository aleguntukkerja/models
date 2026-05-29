'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_requisition', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      number: {
        type: Sequelize.STRING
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
      saveAsStatusType: {
        type: Sequelize.STRING
      },
      requisitionType: {
        type: Sequelize.STRING
      },
      currencyCode: {
        type: Sequelize.STRING
      },
      taxable: {
        type: Sequelize.BOOLEAN
      },
      inclusiveTax: {
        type: Sequelize.BOOLEAN
      },
      description: {
        type: Sequelize.STRING
      },
      typeAutoNumber: {
        type: Sequelize.STRING
      },
      warehouseName: {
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
      aolId : {
        type: Sequelize.INTEGER
      },
      purchaseRequisitionGroupId: {
        type: INTEGER,
        references: {
          id: 'id',
          model: 'purchase_requisition_group'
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
    await queryInterface.dropTable('purchase_requisition');
  }
};
