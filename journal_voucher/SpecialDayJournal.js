import { DATE, DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import JournalGroup from "./JournalGroup.js";
 
const SpecialDayJournal = db.define('special_day_journal',{
    name_day : {
        type : DataTypes.STRING
    },
    date_day : {
        type : DataTypes.STRING
    },
    status : {
        type : DataTypes.BOOLEAN
    }
},{
    freezeTableName : true
});

SpecialDayJournal.belongsTo(JournalGroup,{onDelete : 'cascade'});
JournalGroup.hasMany(SpecialDayJournal)
export default SpecialDayJournal;