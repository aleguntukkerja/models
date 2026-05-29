'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('mark_purchase_return', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      type: {
        type: Sequelize.INTEGER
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
      purchaseReturnGroupId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'purchase_return_group'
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
    await queryInterface.dropTable('mark_purchase_return');
  }
};
