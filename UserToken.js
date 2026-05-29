import { DataTypes , Sequelize } from "sequelize";
import db from "../config/Database.js";
import Users from "./UserModel.js";

const UserToken = db.define('user_token',{
    fcm : {
        type: DataTypes.TEXT('long')
    }
},{
    freezeTableName: true
})


UserToken.belongsTo(Users, { onDelete: "CASCADE"});
export default UserToken;