import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ProjectTo from "./ProjectTo.js";

const ProjectOpenBalanceTo = db.define('project_open_balance_to', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    accountNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    accountName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    amount: {
        type: DataTypes.STRING,
        allowNull: true
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    projectToId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'project_to', 
            key: 'id'
        }
    }
}, {
    tableName: 'project_open_balance_to', 
    timestamps: true 
});

ProjectOpenBalanceTo.belongsTo(ProjectTo, {
    foreignKey: "projectToId",
    onDelete: 'CASCADE'
});
ProjectTo.hasMany(ProjectOpenBalanceTo);

export default ProjectOpenBalanceTo;
