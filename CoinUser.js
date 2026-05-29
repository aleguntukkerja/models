import {  DataTypes } from "sequelize";
import db from "../config/Database";
import CompanyInformation from "./CompanyInformation";

const CoinUser = db.define('coin_user',{
    total_koin : {
        type : DataTypes.INTEGER
    }
});

CompanyInformation.hasOne(CoinUser);
CoinUser.belongsTo(CompanyInformation);
export default CoinUser;