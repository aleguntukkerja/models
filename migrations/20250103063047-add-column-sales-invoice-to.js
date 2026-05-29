module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'orderDownPaymentNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'retailWpName',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'documentTransaction',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'invoiceDp',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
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
      queryInterface.removeColumn('sales_invoices_to', 'orderDownPaymentNumber'),
      queryInterface.removeColumn('sales_invoices_to', 'retailWpName'),
      queryInterface.removeColumn('sales_invoices_to', 'documentTransaction'),
      queryInterface.removeColumn('sales_invoices_to', 'invoiceDp'),
      queryInterface.removeColumn('sales_invoices_to', 'inputDownPayment'),
    ]);
  },
};