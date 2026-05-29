'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('report_list_db_pl', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      reportPlGroupId: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      db_alias: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      aolSessionId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'aol_session',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      percentage: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false, 
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('report_list_db_pl');
  }
};
