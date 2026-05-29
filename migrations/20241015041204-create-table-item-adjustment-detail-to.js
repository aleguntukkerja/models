'use strict';

const { INTEGER } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('item_adjustment_detail_to', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      itemAdjustmentType: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemNo: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      unitCost: {
        type: Sequelize.STRING,
        allowNull: true
      },
      itemUnitName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      quantity: {
        type: Sequelize.FLOAT,
        allowNull: true
      },
      warehouseName: {
        type: Sequelize.STRING,
        allowNull: true
      },
      projectNo : {
        type : Sequelize.STRING,
        allowNull: true
      },
      departmentName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      detailName : {
        type : Sequelize.STRING,
        allowNull: true
      },
      detailNotes : {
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
      itemAdjustmentToId : {
        type : INTEGER,
        references: {
          id : 'id',
          model : 'item_adjustment_to'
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
    await queryInterface.dropTable('item_adjustment_detail_to');
  }
};
