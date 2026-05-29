'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('bank_transfer', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      aolId: {
        type: Sequelize.INTEGER
      },
      fromBankAmount: {
        type: Sequelize.STRING
      },
      fromBankNo: {
        type: Sequelize.STRING
      },
      fromBankName: {
        type: Sequelize.STRING
      },
      toBankNo: {
        type: Sequelize.STRING
      },
      toBankName: {
        type: Sequelize.STRING
      },
      transDate: {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATEONLY
      },
      branchId: {
        type: Sequelize.INTEGER
      },
      branchName: {
        type: Sequelize.STRING
      },
      tobranchId: {
        type: Sequelize.INTEGER
      },
      toBranchName: {
        type: Sequelize.STRING
      },
      fromCurrencyCode: {
        type: Sequelize.STRING
      },
      toCurrencyCode: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT('long')
      },
      differenceAccountNo: {
        type: Sequelize.STRING
      },
      fromBankRate: {
        type: Sequelize.STRING
      },
      toBankRate: {
        type: Sequelize.STRING
      },
      number: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.INTEGER
      },
      error_status: {
        type: Sequelize.TEXT('long')
      },
      botName: {
        type: Sequelize.STRING
      },
      bankTransferGroupId: {
        type: Sequelize.INTEGER,
        references: {
          key: 'id',
          model: 'bank_transfer_group'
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
    await queryInterface.dropTable('bank_transfer');
  }
};
