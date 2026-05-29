import { DataTypes } from "sequelize";
import db from "../../config/Database";
import RollOver from "./RollOver";

const RollOverExpense = db.define('roll_over_expense', {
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
    allocationAmount :{
        type:  DataTypes.STRING
    },
    expenseNotes: {
        type: DataTypes.STRING,
        allowNull: true
    },
    departmentName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    portion  : {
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
})


RollOverExpense.belongsTo(RollOver, { onDelete: 'CASCADE' });
RollOver.hasMany(RollOverExpense);
export default RollOverExpense;