module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'sales_return', // table name
        'returnDocumentNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'sales_return_to', // table name
        'returnDocumentNumber',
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
      queryInterface.removeColumn('sales_return', 'returnDocumentNumber'),
      queryInterface.removeColumn('sales_return_to', 'returnDocumentNumber'),
    ]);
  },
};