import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import CompanyInformation from "./CompanyInformation.js";

const Notification = db.define('notification',{
    title : {
        type : DataTypes.STRING
    },
    type : {
        type : DataTypes.STRING
    },
    subTitle : {
        type : DataTypes.STRING
    },
    payload : {
        type : DataTypes.TEXT('long')
    },
    read_at : {
        type : DataTypes.DATE
    }
},{ 
    freezeTableName : true
});

Notification.belongsTo(CompanyInformation,{ onDelete : 'cascade' })
export default Notification;