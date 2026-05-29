'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('roll_over_serial_number_to', { 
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
      rollOverItemToId : {
        type : Sequelize.INTEGER,
        references: {
          id : 'id',
          model : 'roll_over_item_to'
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
    await queryInterface.dropTable('roll_over_serial_number_to');
  }
};
