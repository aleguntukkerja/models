import db from "../../config/Database";
import { DataTypes } from "sequelize";
import BankTransfer from "./BankTransfer";

const BankTransferDetail = db.define('bank_transfer_detail', {
    aolId: {
        type: DataTypes.INTEGER
    },
    accountNo: {
        type: DataTypes.STRING
    },
    amount: {
        type: DataTypes.STRING
    },
    bankChargeType: {
        type: DataTypes.STRING
    },
    expenseName: {
        type: DataTypes.STRING
    },
    memo: {
        type: DataTypes.TEXT('long')
    },
    departmentName: {
        type: DataTypes.STRING
    },
    projectNo: {
        type: DataTypes.STRING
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

BankTransferDetail.belongsTo(BankTransfer);
BankTransfer.hasMany(BankTransferDetail);
export default BankTransferDetail;