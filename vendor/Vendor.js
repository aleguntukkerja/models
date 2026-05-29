import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import AolSession from "../bot/AolSession.js";
import VendorItem from "./VendorItem.js"

const { dataType } = Sequelize;


const Vendor  = db.define('vendor',{
    code : {
        type : DataTypes.STRING
    },
    company_id : {
        type : DataTypes.INTEGER
    },
    db_from : {
        type :  DataTypes.STRING
    },
    bot_from : {
        type : DataTypes.INTEGER
    },
    aolHasBot_from : {
        type : DataTypes.INTEGER
    },
    db_to : {
        type :  DataTypes.STRING
    },
    bot_to : {
        type : DataTypes.INTEGER
    },
    aolHasBot_to : {
        type : DataTypes.INTEGER
    },
    is_status : {
        type :  DataTypes.INTEGER
    },
    createdAt : {
        type : DataTypes.DATE
    },
    db_sync : {
        type : DataTypes.INTEGER
    },
    error_message : {
        type : DataTypes.STRING
    }

},{
    freezeTableName : true
});

Vendor.belongsTo(AolSession);
Vendor.hasMany(VendorItem,{ foreignKey : 'vendor_id'});

export default Vendor;