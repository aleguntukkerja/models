import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import MasterCoa from "./MasterCoa.js";
import AolSession from "../bot/AolSession.js";

const MasterListDbCoa = db.define('master_list_db_coa',{
    total_coa : {
        type : DataTypes.INTEGER
    },
    db_alias : {
        type : DataTypes.STRING
    }
},{
    freezeTableName : true
})

MasterListDbCoa.belongsTo(MasterCoa,{onDelete :'cascade'});
MasterCoa.hasMany(MasterListDbCoa);
MasterListDbCoa.belongsTo(AolSession,{onDelete:'cascade'})
export default MasterListDbCoa;