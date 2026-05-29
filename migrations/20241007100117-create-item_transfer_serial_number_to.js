'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // await queryInterface.dropTable('item_transfer_serial_number_to', { force: true });
    await queryInterface.createTable('item_transfer_serial_number_to', { 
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
      itemTransferItemToId : {
        type : Sequelize.INTEGER,
        references: {
          id : 'id',
          model : 'item_transfer_item_to'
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
    await queryInterface.dropTable('item_transfer_serial_number_to');
  }
};
