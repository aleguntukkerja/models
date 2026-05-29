"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("project", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            noSetting: {
                type: Sequelize.STRING,
            },
            companyId: {
                type: Sequelize.INTEGER,
            },
            progress: {
                type: Sequelize.INTEGER,
            },
            finished: {
                type: Sequelize.BOOLEAN,
            },
            errorLine: {
                type: Sequelize.TEXT("long"),
            },
            isStatus: {
                type: Sequelize.INTEGER,
            },
            startDate: {
                type: Sequelize.DATE,
            },
            finishDate: {
                type: Sequelize.DATE,
            },
            asOf: {
                type: Sequelize.DATE,
            },
            projectNo: {
                type: Sequelize.STRING,
            },
            projectName: {
                type: Sequelize.STRING,
            },
            suspended: {
                type: Sequelize.BOOLEAN,
            },
            branch: {
                allowNull: true,
                type: Sequelize.STRING,
            },
            branchId: {
                type: Sequelize.TEXT("long"),
            },
            contractNo: {
                allowNull: true,
                type: Sequelize.STRING,
            },
            contactName: {
                allowNull: true,
                type: Sequelize.STRING,
            },
            managerName: {
                allowNull: true,
                type: Sequelize.STRING,
            },
            botName: {
                type: Sequelize.STRING,
            },
            customerNo: {
                type: Sequelize.STRING,
            },
            customerName: {
                type: Sequelize.STRING,
            },
            description: {
                type: Sequelize.TEXT,
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            projectGroupId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "project_group",
                    key: "id",
                },
                onDelete  : "CASCADE"
            },
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("project");
    },
};
