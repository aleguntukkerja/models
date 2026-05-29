'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('sales_order_to', { 
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      aolId : {
        type : Sequelize.STRING,
        allowNull : true
      },
      number : {
        type : Sequelize.STRING,
        allowNull : true
      },
      customerNo : {
        type : Sequelize.STRING,
        allowNull : true
      },
      customerName: {
        type: Sequelize.STRING
      },
      transDate : {
        type : Sequelize.STRING,
        allowNull : true
      },
      totalAmount: {
        type: Sequelize.STRING
      },
      branchId : {
        type : Sequelize.STRING,
        allowNull : true
      },
      branchName : {
        type : Sequelize.STRING,
        allowNull : true
      },
      cashDiscPercent : {
        type : Sequelize.STRING,
        allowNull : true
      },
      cashDiscount : {
        type : Sequelize.STRING,
        allowNull : true
      },
      currencyCode : {
        type : Sequelize.STRING,
        allowNull : true
      },
      description : {
        type : Sequelize.STRING,
        allowNull : true
      },
      fobName : {
        type : Sequelize.STRING,
        allowNull : true
      },
      inclusiveTax : {
        type : Sequelize.BOOLEAN,
        allowNull : true
      },
      paymentTermName : {
        type : Sequelize.STRING,
        allowNull : true
      },
      poNumber : {
        type : Sequelize.STRING,
        allowNull : true
      },
      rate : {
        type : Sequelize.STRING,
        allowNull : true
      },
      shipDate : {
        type : Sequelize.STRING,
        allowNull : true
      },
      transDateFormat : {
        type : Sequelize.DATE
      },
      shipmentName : {
        type : Sequelize.STRING,
        allowNull : true
      },
      taxable : {
        type : Sequelize.BOOLEAN,
        allowNull : true
      },
      toAddress : {
        type : Sequelize.STRING,
        allowNull : true
      },
      typeAutoNumber : {
        type : Sequelize.STRING,
        allowNull : true
      },
      salesOrderId : {
        type : INTEGER,
        references : {
          id : 'id',
          model : 'sales_order'
        },
        onDelete : 'CASCADE',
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

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('sales_order_to');
  }
};
