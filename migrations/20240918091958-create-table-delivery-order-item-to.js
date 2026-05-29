'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('delivery_order_item_to', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      itemNo: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      unitPrice: {
        type: Sequelize.STRING,
        allowNull: true
      },
      departmentName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      detailName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      detailNotes: {
        type: Sequelize.STRING,
        allowNull: true
      },
      aolId: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemCashDiscount: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemDiscPercent : {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemUnitName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      projectNo: {
        type: Sequelize.STRING,
        allowNull: true
      },
      quantity: {
        type: Sequelize.STRING,
        allowNull: true
      },
      controlQuantity: {
        type: Sequelize.STRING,
        allowNull: true
      },
      salesmanListNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      reverseInvoiceNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      salesQuotationNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      salesOrderNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      warehouseName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      useTax1: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      useTax2: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      useTax3: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      dataClassification1Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification2Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification3Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification4Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification5Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification6Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification7Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification8Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification9Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification10Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      deliveryOrderToId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'delivery_order_to'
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
    await queryInterface.dropTable('delivery_order_item_to');
  }
};
