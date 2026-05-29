'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('purchase_return_group', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      no_setting: {
        type: Sequelize.STRING,
        allowNull: true
      },
      order_type: {
        type: Sequelize.STRING,
        allowNull: true
      },
      modul: {
        type: Sequelize.STRING,
        allowNull: true
      },
      is_convert: {
        type: Sequelize.STRING,
        allowNull: true
      },
      status: {
        type: Sequelize.INTEGER
      },
      startDate: {
        type: Sequelize.STRING,
        allowNull: true
      },
      endDate: {
        type: Sequelize.STRING,
        allowNull: true
      },
      db_from: {
        type: Sequelize.INTEGER
      },
      db_to: {
        type: Sequelize.INTEGER
      },
      branch: {
        type: Sequelize.STRING,
        allowNull: true
      },
      has_bot_from: {
        type: Sequelize.STRING,
        allowNull: true
      },
      has_bot_to: {
        type: Sequelize.STRING,
        allowNull: true
      },
      is_discount: {
        type: Sequelize.BOOLEAN
      },
      retrieval_date: {
        type: Sequelize.STRING,
        allowNull: true
      },
      progress: {
        type: Sequelize.STRING,
        allowNull: true
      },
      taxable: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      no_taxable: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      manualNumber: {
        type: Sequelize.STRING,
        allowNull: true
      },
      typeAutoNumber: {
        type: Sequelize.INTEGER
      },
      typeAutoNumberName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      discount_type: {
        type: Sequelize.STRING,
        allowNull: true
      },
      refresh_customer: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      error_bank: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      error_customer: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      error_status: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          id: 'id',
          model: 'users'
        },
        onDelete: 'CASCADE'
      },
      companyInformationId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'company_information',
        },
        onDelete: 'CASCADE'
      },
      purchaseReturnGroupId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'purchase_return_group'
        },
        onDelete: 'CASCADE'
      },
      delayTimeId: {
        type: Sequelize.INTEGER,
        references: {
          id: 'id',
          model: 'delay_time'
        },
        onDelete: 'SET NULL'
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
    await queryInterface.dropTable('purchase_return_group');
  }
};
