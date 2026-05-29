import db from "../../config/Database";
import { DataTypes } from "sequelize";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";
import Users from "../UserModel.js";

const BankTransferGroup = db.define('bank_transfer_group', {
    no_setting: {
        type: DataTypes.STRING,
        allowNull: true
    },
    order_type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    modul: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_convert: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.INTEGER
    },
    startDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    endDate: {
        type: DataTypes.STRING,
        allowNull: true
    },
    db_from: {
        type: DataTypes.INTEGER
    },
    db_to: {
        type: DataTypes.INTEGER
    },
    branch: {
        type: DataTypes.STRING,
        allowNull: true
    },
    has_bot_from: {
        type: DataTypes.STRING,
        allowNull: true
    },
    has_bot_to: {
        type: DataTypes.STRING,
        allowNull: true
    },
    retrieval_date: {
        type: DataTypes.STRING,
        allowNull: true
    },
    progress: {
        type: DataTypes.STRING,
        allowNull: true
    },
    manualNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    typeAutoNumber: {
        type: DataTypes.INTEGER
    },
    typeAutoNumberName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    error_bank: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    error_customer: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    error_status: {
        type: DataTypes.TEXT,
        allowNull: true
    },
},{
    freezeTableName: true
})

BankTransferGroup.belongsTo(CompanyInformation, { onDelete : 'CASCADE', onUpdate : 'CASCADE'});
BankTransferGroup.belongsTo(DelayTime, { onDelete : 'SET NULL'});
BankTransferGroup.belongsTo(Users);
export default BankTransferGroup;