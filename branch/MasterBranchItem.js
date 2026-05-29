import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
// import MasterBranch from "./MasterBranch.js";

const MasterBranchItem = db.define('master_branch_item',{
    from_branch_id : {
        type : DataTypes.INTEGER
    },
    from_branch_name : {
        type : DataTypes.STRING
    },
    from_db : {
        type : DataTypes.STRING
    },
    from_branch_suspend : {
        type : DataTypes.BOOLEAN
    },
    to_branch_id : {
        type : DataTypes.INTEGER
    },
    to_branch_name : {
        type : DataTypes.STRING
    },
    to_db : {
        type : DataTypes.STRING
    },
    to_branch_suspend : {
        type : DataTypes.BOOLEAN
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

export default MasterBranchItem;