'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('report_db_list_cash_flow', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING
      },
      aolSessionId: {
        type: Sequelize.INTEGER,
        references : {
          id : 'id',
          model : 'aol_session',
        },
        onDelete: 'CASCADE', 
        onUpdate: 'CASCADE'
      },
      reportCashFlowGroupId: {
        type: Sequelize.INTEGER,
        references : {
          id : 'id',
          model : 'report_cash_flow_group',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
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
    await queryInterface.dropTable('report_db_list_cash_flow');
  }
};