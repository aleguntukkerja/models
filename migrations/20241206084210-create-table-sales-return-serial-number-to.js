'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('sales_return_serial_number_to', { 
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      aolId : {
        type : Sequelize.INTEGER,
        allowNull: true
      },
      expiredDate : {
        type : Sequelize.STRING,
        allowNull: true
      },
      quantity : {
        type : Sequelize.STRING,
        allowNull: true
      },
      serialNumberNo : {
        type : Sequelize.STRING,
        allowNull: true
      },
      salesReturnItemToId : {
        type : Sequelize.INTEGER,
        references: {
          id : 'id',
          model : 'sales_return_item_to'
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

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('sales_return_serial_number_to');
  }
};
