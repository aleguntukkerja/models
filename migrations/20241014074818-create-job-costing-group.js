'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_costing_group', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      noSetting: {
        type: Sequelize.STRING
      },
      orderType: {
        type: Sequelize.STRING
      },
      modul: {
        type: Sequelize.STRING
      },
      isConvert: {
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
      dbFrom: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      dbTo: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      branch: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      customer: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      taxable: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      noTaxable: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      hasBotId: {
        allowNull: true,
        type: Sequelize.STRING
      },
      hasBotTo: {
        allowNull: true,
        type: Sequelize.STRING
      },
      hasBotFrom: {
        allowNull: true,
        type: Sequelize.STRING
      },
      isDiscount: {
        allowNull: true,
        type: Sequelize.BOOLEAN
      },
      discountType: {
        allowNull: true,
        type: Sequelize.STRING
      },
      discountValue: {
        allowNull: true,
        type: Sequelize.STRING
      },
      retrievalDate: {
        allowNull: true,
        type: Sequelize.STRING
      },
      manualNumber: {
        allowNull: true,
        type: Sequelize.STRING
      },
      progress: {
        allowNull: true,
        type: Sequelize.STRING
      },
      errorStatus: {
        allowNull: true,
        type: Sequelize.TEXT('long')
      },
      successCount: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      failedCount: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      progressCount: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      refreshCustomer: {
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
      jobCostingGroupId: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'job_costing_group',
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
      jobCostingGroupAutomatic: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      refreshItem: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      errorItem: {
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
    await queryInterface.dropTable('job_costing_group');
  }
};