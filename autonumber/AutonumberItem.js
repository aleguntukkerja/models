import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
const { dataType } = Sequelize;


const AutonumberItem  = db.define('autonumber_item',{
    autonumber_id : {
        type : DataTypes.INTEGER
    },
    aol_id : {
        type : DataTypes.INTEGER
    },
    name : {
        type :  DataTypes.STRING
    },
    reset_type : {
        type :  DataTypes.STRING
    },
    counter_digit : {
        type :  DataTypes.INTEGER
    },
    is_suspend : {
        type :  DataTypes.INTEGER
    },
},{
    freezeTableName : true
});

export default AutonumberItem;