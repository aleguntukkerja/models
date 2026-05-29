import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import ProjectGroup from "./ProjectGroup.js";

const Project = db.define(
    "project",
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true,
        },
        noSetting: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        companyId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        progress: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        finished: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        errorLine: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
        isStatus: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        startDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        finishDate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        asOf: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        projectNo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        projectName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        suspended: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
        branch: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        branchId: {
            type: DataTypes.TEXT("long"),
            allowNull: true,
        },
        contractNo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        contactName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        managerName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        botName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        customerNo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        customerName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        projectGroupId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "project_group",
                key: "id",
            },
        },
    },
    {
        freezeTableName: true,
        timestamps: true,
    }
);

Project.belongsTo(ProjectGroup, {
    foreignKey: "projectGroupId",
    onDelete: "CASCADE"
});
ProjectGroup.hasMany(Project);

export default Project;
