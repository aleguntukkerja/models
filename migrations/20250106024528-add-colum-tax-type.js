module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      // Sales Invoice
      queryInterface.addColumn(
        'sales_invoices', // table name
        'taxType',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'taxType',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

      // Purchase Invoice
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'taxType',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'taxType',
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
      queryInterface.removeColumn('sales_invoices', 'taxType'),
      queryInterface.removeColumn('sales_invoices_to', 'taxType'),

      queryInterface.removeColumn('purchase_invoices', 'taxType'),
      queryInterface.removeColumn('purchase_invoices_to', 'taxType'),
    ]);
  },
};