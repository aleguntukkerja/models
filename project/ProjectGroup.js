import { DataTypes } from "sequelize";
import db from "../../config/Database.js";
import CompanyInformation from "../CompanyInformation.js";
import DelayTime from "../DelayTime.js";

const ProjectGroup = db.define("project_group", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    noSetting: {
        type: DataTypes.STRING,
    },
    orderType: {
        type: DataTypes.STRING,
    },
    modul: {
        type: DataTypes.STRING,
    },
    isConvert: {
        type: DataTypes.STRING,
    },
    manualNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    startDate: {
        type: DataTypes.STRING,
    },
    endDate: {
        type: DataTypes.STRING,
    },
    dbFrom: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    dbTo: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    branch: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    hasBotId: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    hasBotTo: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    hasBotFrom: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    retrievalDate: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    progress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    errorStatus: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
    },
    successCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    failedCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    progressCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    companyInformationId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "company_information",
            key: "id",
        },
    },
    projectGroupId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: "project_group",
            key: "id",
        },
    },
    delayTimeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: "delay_time",
            key: "id",
        },
        onDelete: "SET NULL",
    },
    projectAutomatic: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    refreshItem: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
    },
    errorItem: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    typeAutoNumber: {
        type: DataTypes.TEXT("long"),
    },
    typeAutoNumberName: {
        type: DataTypes.TEXT("long"),
    },
}, {
    timestamps: true,
    freezeTableName: true
});

ProjectGroup.belongsTo(CompanyInformation, { foreignKey: 'companyInformationId' , onDelete : "CASCADE" });
CompanyInformation.hasMany(ProjectGroup);
ProjectGroup.belongsTo(ProjectGroup, { as: 'parentGroup', foreignKey: 'projectGroupId' , onDelete : "CASCADE"});
ProjectGroup.belongsTo(DelayTime, { foreignKey: 'delayTimeId', onDelete: 'SET NULL' });

export default ProjectGroup;
