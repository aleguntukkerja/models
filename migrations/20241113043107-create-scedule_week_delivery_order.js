"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("schedule_week_delivery_order", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            day: {
                type: Sequelize.STRING,
            },
            time_type: {
                type: Sequelize.STRING,
            },
            num_day: {
                type: Sequelize.INTEGER,
            },
            start_time: {
                type: Sequelize.STRING,
            },
            end_time: {
                type: Sequelize.STRING,
            },
            status: {
                type: Sequelize.BOOLEAN,
            },
            deliveryOrderGroupId: {
                type: Sequelize.INTEGER,
                references: {
                    key: "id",
                    model: "delivery_order_group",
                },
                onDelete: "CASCADE",
                onUpdate: "CASCADE",
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("schedule_week_delivery_order");
    },
};
