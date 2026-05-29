'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('discount_delivery_order', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      type: {
        type: Sequelize.STRING,
        allowNull: true
      },
      currency: {
        type: Sequelize.STRING,
        allowNull: true
      },
      discount_type: {
        type: Sequelize.STRING,
        allowNull: true
      },
      value: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      deliveryOrderGroupId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'delivery_order_group'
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
    await queryInterface.dropTable('discount_delivery_order');
  }
};
