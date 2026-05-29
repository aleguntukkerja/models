'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('report_list_cash_flow', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      accountNo: {
        type: Sequelize.STRING
      },
      accountName: {
        type: Sequelize.STRING
      },
      accountType: {
        type: Sequelize.STRING
      },
      amount: {
        type: Sequelize.STRING
      },
      reportCashFlowGroupId : {
        type: Sequelize.INTEGER,
        references : {
          id : 'id',
          model : 'report_cash_flow_group',
        },
      },
      reportDbListCashFlowId : {
        type : Sequelize.INTEGER,
        references : {
          id: 'id',
          model : 'report_db_list_cash_flow',
        },
        onDelete : 'CASCADE'
      },
      database : {
        allowNull : true,
        type : Sequelize.STRING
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
    await queryInterface.dropTable('report_list_cash_flow');
  }
};