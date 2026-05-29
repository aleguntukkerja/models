import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
const { dataType } = Sequelize;


const SalesInvoiceExpensesTo  = db.define('sales_invoice_expenses_to',{
    accountNo: {//done
        type : DataTypes.STRING
    },
    expenseName : {//done
        type : DataTypes.INTEGER
    },
    expenseAmount : {//done
        type : DataTypes.INTEGER
    },
    departmentName : {//done
        type : DataTypes.STRING
    },
    projectNo : {//done
        type : DataTypes.STRING
    },
    dataClassification1 : {//done
        type : DataTypes.STRING
    },
    dataClassification2 : {//done
        type : DataTypes.STRING
    },
    dataClassification3 : {//done
        type : DataTypes.STRING
    },
    dataClassification4 : {//done
        type : DataTypes.STRING
    },
    dataClassification5 : {//done
        type : DataTypes.STRING
    },
    dataClassification6 : {//done
        type : DataTypes.STRING
    },
    dataClassification7 : {//done
        type : DataTypes.STRING
    },
    dataClassification8 : {//done
        type : DataTypes.STRING
    },
    dataClassification9 : {//done
        type : DataTypes.STRING
    },
    dataClassification10 : {//done
        type : DataTypes.STRING
    },
    accountNotes : {//done
        type : DataTypes.STRING
    },
    salesOrderNumber : {
        type: DataTypes.STRING
    },
    salesQuotationNumber : {
        type: DataTypes.STRING
    },
},{
    freezeTableName : true
});

export default SalesInvoiceExpensesTo;