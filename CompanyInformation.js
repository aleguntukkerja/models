import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";

const { dataType } = Sequelize;

const CompanyInformation = db.define('company_information',{
        accessReport : {
            type : DataTypes.BOOLEAN
        },
        expiredReport : {
            type : DataTypes.DATE
        },
        user_id : {
            type : DataTypes.INTEGER
        },
        company_name : {
            type : DataTypes.STRING
        },
        npwp : {
            type : DataTypes.STRING
        },
        email : {
            type : DataTypes.STRING
        },
        number_hp : {
            type : DataTypes.STRING
        },
        address : {
            type : DataTypes.STRING
        },
        reff_code : {
            type :  DataTypes.STRING
        },
        detail_address : {
            type : DataTypes.STRING
        },
        website : {
            type : DataTypes.STRING
        },
        server_usage : {
            type : DataTypes.STRING,
            allowNull : false,
            defaultValue: 'public_server'
        },
        type : {
            type : DataTypes.STRING
        },
        status : {
            type : DataTypes.STRING
        },
        image_path : {
            type : DataTypes.TEXT, 
            allowNull:true
        },
        status_company: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        is_active_schedule: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        expired_company_date : {
            type : DataTypes.DATE
        },
    },{
        freezeTableName : true
    });


export default CompanyInformation;