import { DataTypes , Sequelize } from "sequelize";
import db from "../../../config/Database.js";
import CompareDetailJournal from "./CompareDetailJournal.js"

const CompareFieldDetailJournal = db.define('compare_field_detail_journal',{
    valueA : {
        type : DataTypes.STRING
    },
    valueB : {
        type : DataTypes.STRING
    },
    field : {
        type : DataTypes.STRING,
    },
    name : {
        type : DataTypes.STRING 
    },
},{
    freezeTableName : true
});

CompareFieldDetailJournal.belongsTo(CompareDetailJournal,{ onDelete : 'cascade'});
CompareDetailJournal.hasMany(CompareFieldDetailJournal);
export default CompareFieldDetailJournal;