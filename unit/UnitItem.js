import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
const { dataType } = Sequelize;


const UnitItem  = db.define('unit_item',{
    unit_id : {
        type : DataTypes.INTEGER
    },
    from_id : {
        type : DataTypes.INTEGER
    },
    from_name : {
        type : DataTypes.STRING
    },
    to_id : {
        type : DataTypes.INTEGER
    },
    to_name : {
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

export default UnitItem;