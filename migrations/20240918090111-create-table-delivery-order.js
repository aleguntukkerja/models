'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('delivery_order', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      aolId : {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      number: {
        type: Sequelize.STRING
      },
      customerNo: {
        type: Sequelize.STRING
      },
      customerName: {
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
      totalAmount: {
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
      description: {
        type: Sequelize.STRING
      },
      fobName: {
        type: Sequelize.STRING
      },
      inclusiveTax: {
        type: Sequelize.BOOLEAN
      },
      paymentTermName: {
        type: Sequelize.STRING
      },
      poNumber: {
        type: Sequelize.STRING
      },
      rate: {
        type: Sequelize.STRING
      },
      shipDate: {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATE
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
      deliveryOrderGroupId: {
        type: INTEGER,
        references: {
          id: 'id',
          model: 'delivery_order_group'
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
    await queryInterface.dropTable('delivery_order');
  }
};
