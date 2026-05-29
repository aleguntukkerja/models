'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_return_expense_to', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      accountNo: {
        type: Sequelize.STRING
      },
      accountName: {
        type: Sequelize.STRING
      },
      expenseName: {
        type: Sequelize.STRING
      },
      expenseAmount: {
        type: Sequelize.INTEGER
      },
      salesOrderNumber: {
        type: Sequelize.STRING
      },
      departmentName: {
        type: Sequelize.STRING
      },
      purchaseOrderNumber: {
        type: Sequelize.STRING,
      },
      projectNo: {
        type: Sequelize.STRING,
      },
      purchaseRequisitionNumber: {
        type: Sequelize.STRING,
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
      expenseNotes: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      purchaseReturnToId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'purchase_return_to',
          key: 'id'
        },
        onDelete : "CASCADE"
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('purchase_return_expense_to');
  }
};
