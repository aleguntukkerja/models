import { DataTypes } from "sequelize";
import db from "../../config/Database.js";

const detailSerialNumber = db.define('detail_serial_number',{
    _status : {
        type : DataTypes.STRING
    },
    expiredDate : {
        type : DataTypes.STRING
    },
    aolId : {
        type : DataTypes.INTEGER
    },
    quantity : {
        type : DataTypes.STRING
    },
    serialNumberNo : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
});


export default detailSerialNumber;