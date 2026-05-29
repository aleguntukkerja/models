module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'report_pl_group', // table name
        'profileName',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'report_pl_group', // table name
        'useProfile',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
      ),
    ]);
  },

  down(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.removeColumn('report_pl_group', 'profileName'),
      queryInterface.removeColumn('report_pl_group', 'useProfile'),
    ]);
  },
};