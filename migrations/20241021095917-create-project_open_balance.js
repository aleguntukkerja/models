"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("project_open_balance", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            accountNo: {
                allowNull: true, 
                type: Sequelize.STRING
            },
            accountName: {
                allowNull: true, 
                type: Sequelize.STRING
            },
            amount: {
                allowNull: true, 
                type: Sequelize.STRING
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            projectId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "project",
                    key: "id",
                },
                onDelete : "CASCADE"
            },
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("project_open_balance");
    },
};
