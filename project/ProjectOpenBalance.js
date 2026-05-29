import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import Project from "./Project.js";

const ProjectOpenBalance = db.define('project_open_balance', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    accountNo: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    accountName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    amount: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    projectId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'project',
            key: 'id',
        },
    },
}, {
    tableName: 'project_open_balance',
    timestamps: true,
    freezeTableName: true
});

ProjectOpenBalance.belongsTo(Project, {
    foreignKey: "projectId",
    onDelete: 'CASCADE'
});
Project.hasMany(ProjectOpenBalance);

export default ProjectOpenBalance;
