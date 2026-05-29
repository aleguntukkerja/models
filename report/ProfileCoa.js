import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import MasterCoa from "./MasterCoa.js";

const ProfileCoa = db.define('profile_coa', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
},{
    freezeTableName: true
}); 

ProfileCoa.belongsTo(CompanyInformation, { onDelete: 'CASCADE', onUpdate: 'CASCADE'});
ProfileCoa.belongsTo(MasterCoa, { onDelete: 'CASCADE', onUpdate: 'CASCADE'});
MasterCoa.hasMany(ProfileCoa);
export default ProfileCoa;