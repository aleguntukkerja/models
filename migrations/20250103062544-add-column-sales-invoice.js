module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'sales_invoices', // table name
        'orderDownPaymentNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices', // table name
        'retailWpName',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices', // table name
        'documentTransaction',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices', // table name
        'invoiceDp',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices', // table name
        'inputDownPayment',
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
      queryInterface.removeColumn('sales_invoices', 'orderDownPaymentNumber'),
      queryInterface.removeColumn('sales_invoices', 'retailWpName'),
      queryInterface.removeColumn('sales_invoices', 'documentTransaction'),
      queryInterface.removeColumn('sales_invoices', 'invoiceDp'),
      queryInterface.removeColumn('sales_invoices', 'inputDownPayment'),
    ]);
  },
};