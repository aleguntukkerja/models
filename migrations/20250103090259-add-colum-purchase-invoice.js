module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'sales_invoices', // table name
        'notesIdTax',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_invoices_to', // table name
        'notesIdTax',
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
      queryInterface.removeColumn('sales_invoices', 'notesIdTax'),
      queryInterface.removeColumn('sales_invoices_to', 'notesIdTax'),
    ]);
  },
};