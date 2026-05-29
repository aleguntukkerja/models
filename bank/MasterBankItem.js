import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";


const MasterBankItem  = db.define('master_bank_item',{
    from_db_alias : {
        type : DataTypes.STRING
    },
    from_aol_id : {
        type : DataTypes.INTEGER
    },
    from_name : {
        type :  DataTypes.STRING
    },
    from_account_type : {
        type :  DataTypes.STRING
    },
    from_number : {
        type :  DataTypes.STRING
    },
    from_is_suspend : {
        type :  DataTypes.BOOLEAN
    },
    to_db_alias : {
        type : DataTypes.STRING
    },
    to_aol_id : {
        type : DataTypes.INTEGER
    },
    to_name : {
        type :  DataTypes.STRING
    },
    to_account_type : {
        type :  DataTypes.STRING
    },
    to_number : {
        type :  DataTypes.STRING
    },
    to_is_suspend : {
        type :  DataTypes.BOOLEAN
    },
    status_recomendation : {
        type : DataTypes.INTEGER
    }
},{
    freezeTableName : true
});


export default MasterBankItem;