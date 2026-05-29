import db from "../../config/Database";
import { DataTypes } from "sequelize";
import ItemAdjustmentTo from "./ItemAdjsutmentTo";

const ItemAdjustmentDetailTo = db.define('item_adjustment_detail_to',{
    itemAdjustmentType: {
        type: DataTypes.STRING,
        allowNull: true
      },
      itemNo: {
        type: DataTypes.STRING,
        allowNull: true
      },
      itemName: {
        type: DataTypes.STRING,
        allowNull: true
      },
      unitCost: {
        type: DataTypes.STRING,
        allowNull: true
      },
      itemUnitName: {
        type: DataTypes.STRING,
        allowNull: true
      },
      quantity: {
        type: DataTypes.FLOAT,
        allowNull: true
      },
      warehouseName: {
        type: DataTypes.STRING,
        allowNull: true
      },
      projectNo : {
        type : DataTypes.STRING,
        allowNull: true
      },
      departmentName : {
        type : DataTypes.STRING,
        allowNull: true
      },
      detailName : {
        type : DataTypes.STRING,
        allowNull: true
      },
      detailNotes : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification1Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification2Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification3Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification4Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification5Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification6Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification7Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification8Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification9Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
      dataClassification10Name : {
        type : DataTypes.STRING,
        allowNull: true
      },
},{
    freezeTableName: true
})

ItemAdjustmentDetailTo.belongsTo(ItemAdjustmentTo,{onDelete: 'CASCADE'});
export default ItemAdjustmentDetailTo;