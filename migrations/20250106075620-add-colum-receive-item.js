module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      // Sales Invoice
      queryInterface.addColumn(
        'receive_items_item', // table name
        'useTax2',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'receive_items_item', // table name
        'useTax3',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),


      queryInterface.addColumn(
        'receive_items_item_to', // table name
        'useTax2',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'receive_items_item_to', // table name
        'useTax3',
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
      queryInterface.removeColumn('receive_items_item', 'useTax2'),
      queryInterface.removeColumn('receive_items_item', 'useTax3'),

      queryInterface.removeColumn('receive_items_item_to', 'useTax2'),
      queryInterface.removeColumn('receive_items_item_to', 'useTax3'),
    ]);
  },
};