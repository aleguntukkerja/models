'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('sales_return', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      customerNo: {
        type: Sequelize.STRING
      },
      customerName: {
        type: Sequelize.STRING
      },
      returnType : {
        type: Sequelize.STRING
      },
      taxDate : {
        type: Sequelize.STRING
      },
      taxNumber : {
        type: Sequelize.STRING
      },
      branchId: {
        type: Sequelize.STRING
      },
      branchName: {
        type: Sequelize.STRING
      },
      cashDiscPercent: {
        type: Sequelize.STRING
      },
      cashDiscount: {
        type: Sequelize.STRING
      },
      currencyCode: {
        type: Sequelize.STRING
      },
      deliveryOrderNumber: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT('long')
      },
      fiscalRate : {
        type: Sequelize.STRING
      },
      totalAmount: {
        type: Sequelize.STRING
      },
      fobName: {
        type: Sequelize.STRING
      },
      inclusiveTax: {
        type: Sequelize.BOOLEAN
      },
      invoiceNumber: {
        type: Sequelize.STRING
      },
      number: {
        type: Sequelize.STRING
      },
      paymentTermName: {
        type: Sequelize.STRING
      },
      rate: {
        type: Sequelize.STRING
      },
      returnStatusType: {
        type: Sequelize.STRING
      },
      shipmentName: {
        type: Sequelize.STRING
      },
      taxable: {
        type: Sequelize.BOOLEAN
      },
      toAddress: {
        type: Sequelize.STRING
      },
      transDate: {
        type: Sequelize.STRING
      },
      shipDate: {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATE
      },
      typeAutoNumber: {
        type: Sequelize.STRING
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
      salesReturnGroupId: {
        type: INTEGER,
        references: {
          id: 'id',
          model: 'sales_return_group'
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
    await queryInterface.dropTable('sales_return');
  }
};
