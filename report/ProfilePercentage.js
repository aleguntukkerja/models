import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import MasterListDbCoa from "./MasterListDbCoa.js";
import ProfileCoa from "./ProfileCoa.js";


const ProfilePercentage = db.define('profile_percentage', {
    percentage: {
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    freezeTableName: true
});

ProfilePercentage.belongsTo(MasterListDbCoa, { onDelete: 'CASCADE', onUpdate: 'CASCADE'});
ProfilePercentage.belongsTo(ProfileCoa, { onDelete: 'CASCADE', onUpdate: 'CASCADE'});
MasterListDbCoa.hasMany(ProfilePercentage);
ProfileCoa.hasMany(ProfilePercentage);
export default ProfilePercentage;