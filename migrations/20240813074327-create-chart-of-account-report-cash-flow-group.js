'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('report_cash_flow_group', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      no_setting: {
        type: Sequelize.STRING
      },
      order_type: {
        type: Sequelize.STRING
      },
      listAolSessionId: {
        type: Sequelize.STRING
      },
      fromDate: {
        type: Sequelize.STRING
      },
      toDate: {
        type: Sequelize.STRING
      },
      fromDateView : {
        type: Sequelize.STRING
      },
      toDateView : {
        type : Sequelize.STRING
      },
      status: {
        type: Sequelize.INTEGER
      },
      companyInformationId : {
        type : Sequelize.INTEGER,
        references : {
          model :'company_information',
          id : 'id',
        },
        onDelete : 'CASCADE',
      },
      error_status: {
        type: Sequelize.TEXT('long')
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
    await queryInterface.dropTable('report_cash_flow_group');
  }
};