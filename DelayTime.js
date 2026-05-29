import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";

const DelayTime = db.define('delay_time',{
    name : {
        type : DataTypes.STRING
    },
    time : {
        type : DataTypes.TIME
    },
},{
    freezeTableName : true
});

export default DelayTime;