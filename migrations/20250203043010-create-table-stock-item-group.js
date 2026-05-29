'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stock_item_group', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      no_setting: {
        type: Sequelize.STRING,
        allowNull: true
      },
      error_status: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      databaseList: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      status: {
        type: Sequelize.INTEGER
      },
      startDate: {
        type: Sequelize.STRING,
        allowNull: true
      },
      listBotId: {
        type: Sequelize.STRING,
        allowNull: true
      },
      grandTotalCogs: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          id: 'id',
          model: 'users'
        },
        onDelete: 'CASCADE'
      },
      companyInformationId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'company_information',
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
    await queryInterface.dropTable('stock_item_group');
  }
};
