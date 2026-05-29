module.exports = {
    up(queryInterface, Sequelize) {
        return Promise.all([
            queryInterface.addColumn(
                "sales_down_payment",
                "notesIdTax", 
                {
                    type: Sequelize.STRING,
                    allowNull: true,
                }
            ),
            queryInterface.addColumn(
                "sales_down_payment",
                "documentTransaction", 
                {
                    type: Sequelize.STRING,
                    allowNull: true,
                }
            ),
            queryInterface.addColumn(
                "sales_down_payment_to",
                "notesIdTax", 
                {
                    type: Sequelize.STRING,
                    allowNull: true,
                }
            ),
            queryInterface.addColumn(
                "sales_down_payment_to",
                "documentTransaction", 
                {
                    type: Sequelize.STRING,
                    allowNull: true,
                }
            ),
        ]);
    },

    down(queryInterface) {
        return Promise.all([
            queryInterface.removeColumn("sales_down_payment", "notesIdTax"),
            queryInterface.removeColumn("sales_down_payment", "documentTransaction"),
            queryInterface.removeColumn("sales_down_payment_to", "notesIdTax"),
            queryInterface.removeColumn("sales_down_payment_to", "documentTransaction"),
        ]);
    },
};
