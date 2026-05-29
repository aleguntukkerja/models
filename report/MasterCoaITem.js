import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import MasterCoa from "./MasterCoa.js";
import AolSession from "../bot/AolSession.js";
import AolHasBot from "../bot/AolHasBot.js";
import MasterListDbCoa from "./MasterListDbCoa.js";
import { v4 as uuidv4 } from "uuid"
const MasterCoaItem = db.define('master_coa_item',{
    id : {
        type : DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    coa_id : {
        type : DataTypes.STRING
    },
    no : {
        type : DataTypes.STRING
    },
    name : {
        type : DataTypes.STRING
    },
    accountType : {
        type : DataTypes.STRING  
    },
    accountTypeName : {
        type : DataTypes.STRING  
    },
    db_alias : {
        type : DataTypes.STRING
    },
    suspended : {
        type : DataTypes.BOOLEAN
    },
    status : {
        type : DataTypes.INTEGER
    },
},{
    freezeTableName : true,
    hooks: {
        beforeCreate: (account) => {
            account.id = uuidv4();
        }
    }
});

MasterCoaItem.belongsTo(MasterListDbCoa,{onDelete : 'cascade'});
MasterListDbCoa.hasMany(MasterCoaItem);
MasterCoaItem.belongsTo(MasterCoa);
MasterCoa.hasMany(MasterCoaItem);
MasterCoaItem.hasMany(MasterCoaItem, {
    foreignKey: 'masterCoaItemId',
    as: 'children'
});
MasterCoaItem.belongsTo(MasterCoaItem, {
    foreignKey: 'masterCoaItemId',
    as: 'parent'
});
MasterCoaItem.belongsTo(AolSession,{onDelete : 'cascade'});
export default MasterCoaItem;