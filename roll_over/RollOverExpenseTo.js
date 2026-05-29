import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import RollOverTo from "./RollOverTo.js";

const RollOverExpenseTo = db.define('roll_over_expense_to', {
    accountNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    accountName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseAmount: {
        type: DataTypes.STRING,
        allowNull: true
    },
    expenseNotes: {
        type: DataTypes.STRING,
        allowNull: true
    },
    departmentName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    portion: {
        type: DataTypes.STRING
    },
    aolId: {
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

RollOverExpenseTo.belongsTo(RollOverTo, { onDelete: 'CASCADE' });
RollOverTo.hasMany(RollOverExpenseTo);
export default RollOverExpenseTo;