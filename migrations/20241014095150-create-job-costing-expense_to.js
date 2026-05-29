'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_costing_expense_to', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      expenseAccountCode: {
        type: Sequelize.STRING
      },
      expenseAccountName: {
        type: Sequelize.STRING
      },
      expenseAmount: {
        type: Sequelize.INTEGER
      },
      department: {
        type: Sequelize.STRING
      },
      project: {
        type: Sequelize.STRING,
      },
      orderNo: {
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
      expenseNotes: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      jobCostingToId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'job_costing_to',
          key: 'id'
        }
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('job_costing_expense_to');
  }
};
