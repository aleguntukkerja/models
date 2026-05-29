import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
const { dataType } = Sequelize;


const WarehouseItem  = db.define('warehouse_item',{
    warehouse_id : {
        type : DataTypes.INTEGER
    },
    from_id : {
        type : DataTypes.INTEGER
    },
    from_code : {
        type : DataTypes.STRING
    },
    from_name : {
        type : DataTypes.STRING
    },
    from_branch : {
        type : DataTypes.STRING
    },
    to_id : {
        type : DataTypes.INTEGER
    },
    to_code : {
        type : DataTypes.STRING
    },
    to_name : {
        type : DataTypes.STRING
    },
    to_branch : {
        type : DataTypes.STRING
    },
    status_recomendation : {
        type : DataTypes.INTEGER
    },
    suspended : {
        type : DataTypes.BOOLEAN
    },
},{
    freezeTableName : true
});

export default WarehouseItem;