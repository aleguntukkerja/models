import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import MasterItem from "./MasterItem.js";

const MasterItemDetail = db.define('master_item_detail',{
    from_item_code : {
        type : DataTypes.STRING
    },
    from_item_id : {
        type : DataTypes.INTEGER
    },
    from_item_name : {
        type : DataTypes.STRING
    },
    from_item_type : {
        type : DataTypes.STRING
    },
    from_db : {
        type : DataTypes.STRING
    },
    from_item_suspend : {
        type : DataTypes.BOOLEAN
    },
    to_item_code : {
        type : DataTypes.STRING
    },
    to_item_id : {
        type : DataTypes.STRING
    },
    to_item_name : {
        type : DataTypes.STRING
    },
    to_item_type : {
        type : DataTypes.STRING
    },
    to_db : {
        type : DataTypes.STRING
    },
    to_item_suspend : {
        type : DataTypes.BOOLEAN
    },
    status_recomendation : {
        type : DataTypes.INTEGER
    },
    suspended : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

MasterItemDetail.belongsTo(MasterItem);

export default MasterItemDetail;