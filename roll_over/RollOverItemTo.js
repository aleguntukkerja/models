import { DataTypes } from "sequelize";
import db from "../../config/Database";
import RollOverTo from "./RollOverTo";

const RollOverItemTo = db.define('roll_over_item_to', {
    itemNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    itemName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    allocationAmount: {
        type: DataTypes.STRING,
        allowNull: true
    }, 
    departmentName: {
        type: DataTypes.STRING,
        allowNull: true 
    },
    detailName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    detailNotes: {
        type: DataTypes.STRING,
        allowNull: true
    },
    aolId: {
        type: DataTypes.STRING,
        allowNull: true
    },
    itemUnitName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    portion: {
        type: DataTypes.STRING,
        allowNull: true
    },
    projectNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    quantity: {
        type: DataTypes.STRING,
        allowNull: true
    },
    warehouseName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification1Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification2Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification3Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification4Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification5Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification6Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification7Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification8Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification9Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dataClassification10Name: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    freezeTableName: true
});

RollOverItemTo.belongsTo(RollOverTo, { onDelete: 'CASCADE' });
RollOverTo.hasMany(RollOverItemTo);
export default RollOverItemTo;