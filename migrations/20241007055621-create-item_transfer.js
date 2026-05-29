'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('item_transfer', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      noSetting: {
        type: Sequelize.STRING
      },
      companyId: {
        type: Sequelize.INTEGER
      },
      errorLine: {
        type: Sequelize.TEXT('long')
      },
      isStatus: {
        type: Sequelize.INTEGER
      },
      warehouse: {
        type: Sequelize.STRING,
      },
      referenceWarehouse: {
        type: Sequelize.STRING,
      },
      transactionDate: {
        type: Sequelize.STRING
      },
      transDateFormat: {
        type: Sequelize.DATE,
      },
      saveAsStatusType: {
        type: Sequelize.STRING,
      },
      transferNumber: {
        type: Sequelize.STRING
      },
      itemTransferType: {
        type: Sequelize.STRING
      },
      symbol: {
        type: Sequelize.STRING
      },
      botName: {
        type: Sequelize.STRING
      },
      fromItemTransferNumber: {
        type: Sequelize.STRING
      },
      differenceItemTransferAccountNumber: {
        type: Sequelize.STRING
      },
      branch: {
        allowNull: true,
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT
      },
      discountPercent: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discountFixed: {
        allowNull: true,
        type: Sequelize.STRING
      },
      charField1: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField2: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField3: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField4: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField5: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField6: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField7: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField8: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField9: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      charField10: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      totalAmount: {
        allowNull: true,
        type: Sequelize.INTEGER,
      },
      itemTransferGroupId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'item_transfer_group',
          key: 'id'
        }
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('item_transfer');
  }
};
