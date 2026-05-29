'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('receive_items', {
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
      vendorCode: {
        type: Sequelize.STRING,
      },
      vendorName: {
        type: Sequelize.STRING,
      },
      transactionDate: {
        type: Sequelize.STRING
      },
      formNumber: {
        type: Sequelize.STRING
      },
      currencyCode: {
        type: Sequelize.STRING
      },
      symbol: {
        type: Sequelize.STRING
      },
      botName: {
        type: Sequelize.STRING
      },
      kursRtl: {
        type: Sequelize.STRING
      },
      vendorBankAccount: {
        type: Sequelize.STRING
      },
      paymentTerm: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      address: {
        type: Sequelize.TEXT
      },
      branch: {
        allowNull: true,
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT
      },
      taxStatus: {
        type: Sequelize.BOOLEAN
      },
      inclusiveTax: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      inclusiveTaxValue: {
        allowNull: true,
        type: Sequelize.STRING
      },
      taxNumber: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discountPercent: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discountFixed: {
        allowNull: true,
        type: Sequelize.STRING
      },
      shipmentDate: {
        allowNull: true,
        type: Sequelize.STRING
      },
      shipment: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      dppAmount: {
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
      receiveNo: {
        type: Sequelize.STRING,
      },
      transactionCode: {
        type: Sequelize.STRING,
        allowNull: true
      },
      fob: {
        type: Sequelize.TEXT,
      },
      transDateFormat: {
        type: Sequelize.DATE,
      },
      receiveItemGroupId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'receive_item_group',
          key: 'id'
        }
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('receive_items');
  }
};
