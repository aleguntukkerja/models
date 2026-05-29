module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'sales_invoice_expenses_to', // table name
        'salesOrderNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoice_expenses_to', // table name
        'salesQuotationNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
    ]);
  },

  down(queryInterface, Sequelize) {
    // logic for reverting the changes
    return Promise.all([
      queryInterface.removeColumn('sales_invoice_expenses_to', 'salesOrderNumber'),
      queryInterface.removeColumn('sales_invoice_expenses_to', 'salesQuotationNumber'),
    ]);
  },
};