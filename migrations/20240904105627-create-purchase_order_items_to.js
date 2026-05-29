'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_order_items_to', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      itemCode: {
        type: Sequelize.STRING
      },
      itemName: {
        type: Sequelize.STRING
      },
      quantity: {
        type: Sequelize.INTEGER
      },
      unit: {
        type: Sequelize.STRING
      },
      unitPrice: {
        type: Sequelize.STRING,
      },
      itemDiscountPercent: {
        type: Sequelize.STRING,
      },
      itemDiscountFixed: {
        type: Sequelize.STRING
      },
      priceTotal: {
        type: Sequelize.STRING
      },
      orderNo: {
        type: Sequelize.STRING
      },
      requestNo: {
        type: Sequelize.TEXT
      },
      description: {
        type: Sequelize.TEXT
      },
      warehouse: {
        type: Sequelize.TEXT
      },
      department: {
        type: Sequelize.STRING
      },
      project: {
        type: Sequelize.STRING
      },
      useTax: {
        type: Sequelize.INTEGER
      },
      purchaseRequisitionId: {
        type: Sequelize.INTEGER
      },
      purchaseRequisitionDetailId: {
        type: Sequelize.INTEGER
      },
      dataClassification1: {
        type: Sequelize.TEXT
      },
      dataClassification2: {
        type: Sequelize.TEXT
      },
      dataClassification3: {
        type: Sequelize.TEXT
      },
      dataClassification4: {
        type: Sequelize.TEXT
      },
      dataClassification5: {
        type: Sequelize.TEXT
      },
      dataClassification6: {
        type: Sequelize.TEXT
      },
      dataClassification7: {
        type: Sequelize.TEXT
      },
      dataClassification8: {
        type: Sequelize.TEXT
      },
      dataClassification9: {
        type: Sequelize.TEXT
      },
      dataClassification10: {
        type: Sequelize.TEXT
      },
      dateField1: {
        allowNull: true,
        type: Sequelize.STRING
      },
      dateField2: {
        allowNull: true,
        type: Sequelize.STRING
      },
      charField1: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField2: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField3: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField4: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField5: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField6: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField7: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField8: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField9: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField10: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField11: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField12: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField13: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField14: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField15: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField1: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField2: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField3: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField4: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField5: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField6: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField7: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField8: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField9: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      numericField10: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      description: {
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      purchaseOrderToId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'purchase_orders_to',
          key: 'id'
        }
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('purchase_order_items_to');
  }
};
