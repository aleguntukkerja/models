import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import SalesInvoiceItemsTo from "./SalesInvoiceItemsTo.js";

const detailSerialNumberTo = db.define('detail_serial_number_to',{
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
})


export default detailSerialNumberTo;