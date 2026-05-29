'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('sales_order_expense', { 
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      accountNo : {
        type : Sequelize.STRING,
        allowNull: true
      },
      accountName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      expenseName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      expenseNote : {
        type : Sequelize.STRING,
        allowNull: true
      },
      salesQuotationNumber : {
        type : Sequelize.STRING,
        allowNull: true
      },
      departmentName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      expenseAmount : {
        type : Sequelize.STRING,
        allowNull: true
      },
      projectNo : {
        type : Sequelize.STRING,
        allowNull: true
      },
      aolId : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification1Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification2Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification3Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification4Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification5Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification6Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification7Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification8Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification9Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      dataClassification10Name : {
        type : Sequelize.STRING,
        allowNull: true
      },
      salesOrderId : {
        type : Sequelize.INTEGER,
        allowNull : true,
        references : {
          id : 'id',
          model : 'sales_order'
        },
        onDelete : 'CASCADE'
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
    await queryInterface.dropTable('sales_order_expense');
  }
};
