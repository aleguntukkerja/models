'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_order_group', {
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
      modul: {
        type: Sequelize.STRING
      },
      is_convert: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      startDate: {
        type: Sequelize.STRING,
      },
      endDate: {
        type: Sequelize.STRING
      },
      db_from: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      db_to: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      branch: {
        allowNull: false,
        type: Sequelize.TEXT
      },
      vendor: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      taxable: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      no_taxable: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      has_bot_id: {
        allowNull: false,
        type: Sequelize.STRING
      },
      is_discount: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      discount_type: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discount_value: {
        allowNull: true,
        type: Sequelize.STRING
      },
      retrieval_date: {
        allowNull: true,
        type: Sequelize.STRING
      },
      manual_number: {
        allowNull: true,
        type: Sequelize.STRING
      },
      po_number: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      ri_number: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      ir_number: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      progress: {
        allowNull: true,
        type: Sequelize.STRING
      },
      error_status: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      success_count: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      failed_count: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      progress_count: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      refresh_vendor: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      userId: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      companyInformationId: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'company_information',
          key: 'id',
        },
      },
      purchaseOrderGroupId: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'purchase_order_group',
          key: 'id',
        }
      },
      delayTimeId: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'delay_time',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },
      purchaseOrderGroupAutomatic: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      refresh_item: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      error_item: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      typeAutoNumber: {
        type: Sequelize.TEXT('long'),
      },
      typeAutoNumberName: {
        type: Sequelize.TEXT('long'),
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('purchase_order_group');
  }
};
