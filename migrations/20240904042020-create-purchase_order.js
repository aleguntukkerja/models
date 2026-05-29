'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_orders', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      no_setting: {
        type: Sequelize.STRING
      },
      company_id: {
        type: Sequelize.INTEGER
      },
      error_line: {
        type: Sequelize.TEXT('long')
      },
      is_status: {
        type: Sequelize.INTEGER
      },
      vendor_code: {
        type: Sequelize.STRING,
      },
      vendor_name: {
        type: Sequelize.STRING,
      },
      transaction_date: {
        type: Sequelize.STRING
      },
      form_number: {
        type: Sequelize.STRING
      },
      currency_code: {
        type: Sequelize.STRING
      },
      symbol: {
        type: Sequelize.STRING
      },
      bot_name: {
        type: Sequelize.STRING
      },
      kurs_rtl: {
        type: Sequelize.STRING
      },
      // kurs_pjk: {
      //   type: Sequelize.STRING
      // },
      // no_faktur: {
      //   type: Sequelize.STRING
      // },
      vendor_bank_account: {
        type: Sequelize.STRING
      },
      payment_term: {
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
      tax_status: {
        type: Sequelize.BOOLEAN
      },
      inclusive_tax: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      inclusive_tax_value: {
        allowNull: true,
        type: Sequelize.STRING
      },
      // tax_date: {
      //   allowNull: true,
      //   type: Sequelize.STRING
      // },
      tax_number: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discount_percent: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discount_fixed: {
        allowNull: true,
        type: Sequelize.STRING
      },
      shipment_date: {
        allowNull: true,
        type: Sequelize.STRING
      },
      shipment: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      dpp_amount: {
        allowNull: true,
        type: Sequelize.STRING
      },
      custom_char_1: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_2: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_3: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_4: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_5: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_6: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_7: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_8: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_9: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_char_10: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_1: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_2: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_3: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_4: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_5: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_6: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_7: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_8: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_9: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_num_10: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      custom_date_1: {
        allowNull: true,
        type: Sequelize.STRING
      },
      custom_date_2: {
        allowNull: true,
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      total_amount: {
        allowNull: true,
        type: Sequelize.INTEGER,
      },
      total_down_payment: {
        type: Sequelize.STRING,
      },
      // document_code: {
      //   allowNull: true,
      //   type: Sequelize.STRING,
      // },
      transaction_code: {
        type: Sequelize.STRING,
        allowNull: true
      },
      fob: {
        type: Sequelize.TEXT,
      },
      transDateFormat: {
        type: Sequelize.DATE,
      },
      purchaseOrderGroupId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'purchase_order_group',
          key: 'id'
        }
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('purchase_orders');
  }
};
