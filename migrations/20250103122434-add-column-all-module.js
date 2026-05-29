module.exports = {
  up(queryInterface, Sequelize) {
    return Promise.all([
      // Header from
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'invoiceDp',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true, 
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'orderDownPaymentNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'reverseInvoice',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'documentTransaction',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices', // table name
        'notesIdTax',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

       // Header To
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'invoiceDp',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'orderDownPaymentNumber',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'reverseInvoice',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'documentTransaction',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoices_to', // table name
        'notesIdTax',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

      // Item
      queryInterface.addColumn(
        'purchase_invoice_items', // table name
        'useTax2',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoice_items', // table name
        'useTax3',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),


      // Item To
      queryInterface.addColumn(
        'purchase_invoice_items_to', // table name
        'useTax2',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoice_items_to', // table name
        'useTax3',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      ),

      // Expense
      queryInterface.addColumn(
        'purchase_invoice_expenses', // table name
        'expenseCurrencyCode',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoice_expenses', // table name
        'amountCurrency',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

      // expenses to
      queryInterface.addColumn(
        'purchase_invoice_expenses_to', // table name
        'expenseCurrencyCode',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),
      queryInterface.addColumn(
        'purchase_invoice_expenses_to', // table name
        'amountCurrency',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

      // Purchase Order
      queryInterface.addColumn(
        'purchase_orders', // table name
        'fillPriceByVendorPrice',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
      ),

      // Purchase Order To
      queryInterface.addColumn(
        'purchase_orders_to', // table name
        'fillPriceByVendorPrice',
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
      // header PI from
      queryInterface.removeColumn('purchase_invoices', 'invoiceDp'),
      queryInterface.removeColumn('purchase_invoices', 'orderDownPaymentNumber'),
      queryInterface.removeColumn('purchase_invoices', 'reverseInvoice'),
      queryInterface.removeColumn('purchase_invoices', 'documentTransaction'),
      queryInterface.removeColumn('purchase_invoices', 'notesIdTax'),

      // header PI To
      queryInterface.removeColumn('purchase_invoices_to', 'invoiceDp'),
      queryInterface.removeColumn('purchase_invoices_to', 'orderDownPaymentNumber'),
      queryInterface.removeColumn('purchase_invoices_to', 'reverseInvoice'),
      queryInterface.removeColumn('purchase_invoices_to', 'documentTransaction'),
      queryInterface.removeColumn('purchase_invoices_to', 'notesIdTax'),

      // header PI Item From
      queryInterface.removeColumn('purchase_invoice_items', 'purchaseOrderNumber'),
      queryInterface.removeColumn('purchase_invoice_items', 'purchaseRequisitionNumber'),
      queryInterface.removeColumn('purchase_invoice_items', 'useTax2'),
      queryInterface.removeColumn('purchase_invoice_items', 'useTax3'),

      // header PI Item To
      queryInterface.removeColumn('purchase_invoice_items', 'purchaseOrderNumber'),
      queryInterface.removeColumn('purchase_invoice_items', 'purchaseRequisitionNumber'),
      queryInterface.removeColumn('purchase_invoice_items', 'useTax2'),
      queryInterface.removeColumn('purchase_invoice_items', 'useTax3'),

      // header PI Expense From
      queryInterface.removeColumn('purchase_invoice_expenses', 'expenseCurrencyCode'),
      queryInterface.removeColumn('purchase_invoice_expenses', 'amountCurrency'),
      queryInterface.removeColumn('purchase_invoice_expenses', 'purchaseOrderNumber'),

      // header PI Expense To
      queryInterface.removeColumn('purchase_invoice_expenses_to', 'expenseCurrencyCode'),
      queryInterface.removeColumn('purchase_invoice_expenses_to', 'amountCurrency'),
      queryInterface.removeColumn('purchase_invoice_expenses_to', 'purchaseOrderNumber'),

      // header PO Header
      queryInterface.removeColumn('purchase_orders', 'fillPriceByVendorPrice'),

      // header PO Header To
      queryInterface.removeColumn('purchase_orders_to', 'fillPriceByVendorPrice'),

    ]);
  },
};