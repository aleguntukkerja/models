import db from "../../config/Database";
import { DataTypes } from "sequelize";
import CompanyInformation from "../CompanyInformation";
import Users from "../UserModel";
import DelayTime from "../DelayTime";

const ItemAdjustmentGroup = db.define('item_adjustment_group', {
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
    is_discount: {
        type: DataTypes.BOOLEAN
    },
    retrieval_date: {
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
    progress: {
        type: DataTypes.STRING,
        allowNull: true
    },
    error_status: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    manualNumber : {
        type : DataTypes.STRING
    }
}, {
    freezeTableName: true
})
ItemAdjustmentGroup.belongsTo(CompanyInformation,{onDelete: 'CASCADE'});
ItemAdjustmentGroup.belongsTo(ItemAdjustmentGroup);
ItemAdjustmentGroup.belongsTo(Users,{onDelete: 'CASCADE'});
ItemAdjustmentGroup.belongsTo(DelayTime);
export default ItemAdjustmentGroup;