import {  DataTypes  } from "sequelize";
import db from "../../config/Database.js";
import JournalGroup from "./JournalGroup.js";

const MarkJournal = db.define('mark_journal',{
    type : {
        type : DataTypes.INTEGER
    },
    currency : {
        type : DataTypes.STRING
    },
    discount_type : {
        type : DataTypes.STRING
    },
    value : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
}); 

MarkJournal.belongsTo(JournalGroup,{ onDelete : 'cascade'});
JournalGroup.hasMany(MarkJournal);
export default MarkJournal;