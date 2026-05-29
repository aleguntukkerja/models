import db from "../../config/Database";
import { DataTypes } from "sequelize";
import BankTransfer from "./BankTransfer";

const BankTransferTo = db.define('bank_transfer_to', {
    aolId: {
        type: DataTypes.INTEGER
    },
    fromBankAmount: {
        type: DataTypes.STRING
    },
    fromBankNo: {
        type: DataTypes.STRING
    },
    fromBankName: {
        type: DataTypes.STRING
    },
    toBankNo: {
        type: DataTypes.STRING
    },
    toBankName: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATEONLY
    },
    branchId: {
        type: DataTypes.INTEGER
    },
    branchName: {
        type: DataTypes.STRING
    },
    tobranchId: {
        type: DataTypes.INTEGER
    },
    toBranchName: {
        type: DataTypes.STRING
    },
    fromCurrencyCode: {
        type: DataTypes.STRING
    },
    toCurrencyCode: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    differenceAccountNo: {
        type: DataTypes.STRING
    },
    fromBankRate: {
        type: DataTypes.STRING
    },
    toBankRate: {
        type: DataTypes.STRING
    },
    number: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    botName: {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
})

BankTransferTo.belongsTo(BankTransfer)
export default BankTransferTo;