'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('discount_purchase_requisition', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      type: {
        type: Sequelize.STRING
      },
      currency: {
        type: Sequelize.STRING
      },
      discount_type: {
        type: Sequelize.STRING
      },
      value: {
        type: Sequelize.INTEGER
      },
      purchaseRequisitionGroup: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'purchase_requisition_group'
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
      },
    })
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('discount_purchase_requisition');
  }
};
