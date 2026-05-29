import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";

const MasterCoa = db.define('master_coa',{
    code  : {
        type : DataTypes.STRING
    },
    total_coa : {
        type : DataTypes.INTEGER
    },
    error_status : {
        type: DataTypes.TEXT('long')
    }, 
    is_status : {
        type : DataTypes.INTEGER
    },
    has_bot_id : {
        type : DataTypes.STRING
    },
    is_excel : {
        type : DataTypes.INTEGER
    },
    name : {
        type : DataTypes.STRING
    },
    error_message: {
        type: DataTypes.TEXT('long')
    },
},{
    freezeTableName : true
});

MasterCoa.belongsTo(CompanyInformation);
export default MasterCoa;