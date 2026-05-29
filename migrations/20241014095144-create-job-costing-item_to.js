'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_costing_item_to', {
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
      description: {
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
    await queryInterface.dropTable('job_costing_item_to');
  }
};
