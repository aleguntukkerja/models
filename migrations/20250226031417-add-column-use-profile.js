module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'report_group', // table name
        'useProfile',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
      ),
      queryInterface.addColumn(
        'report_group', // table name
        'profileCoaId',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'profile_coa',
            key: 'id',
          },
          onDelete: 'SET NULL',
          onUpdate: 'CASCADE',
        },
      ),
    ]);
  },

  down(queryInterface, Sequelize) {
    // logic for reverting the changes
    return Promise.all([
      queryInterface.removeColumn('report_group', 'useProfile'),
      queryInterface.removeColumn('report_group', 'profileCoaId'),
    ]);
  },
};