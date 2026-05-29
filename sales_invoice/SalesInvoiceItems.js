import { DataTypes , Sequelize } from "sequelize";
import db from "../../config/Database.js";
import detailSerialNumber from "./detailSerialNumber.js";
const { dataType } = Sequelize;


const SalesInvoiceItems  = db.define('sales_invoice_items',{
    itemNo : {//done
        type : DataTypes.STRING
    },
    itemName : {//done
        type : DataTypes.STRING
    },
    quantity : {//done
        type : DataTypes.STRING
    },
    itemUnit : {//done
        type : DataTypes.STRING
    },
    unitPrice : {//done
        type : DataTypes.STRING
    },
    itemDiscPercent : {//done
        type : DataTypes.STRING
    },
    itemCashDiscount : {//done
        type : DataTypes.STRING
    },
    notes : {//done
        type : DataTypes.STRING
    },
    warehouse : {//done
        type : DataTypes.STRING
    },
    salesmanListNumber : {//done
        type : DataTypes.STRING
    },
    departmentName : {//done
        type : DataTypes.STRING
    },
    projectNo : {//done
        type : DataTypes.STRING
    },
    useTax1 : {//done
        type : DataTypes.BOOLEAN
    },
    useTax2 : {//done
        type : DataTypes.BOOLEAN
    },
    useTax3 : {//done
        type : DataTypes.BOOLEAN
    },
    charField1 : {//done
        type : DataTypes.STRING
    },
    charField2 : {//done
        type : DataTypes.STRING
    },
    charField3 : {//done
        type : DataTypes.STRING
    },
    charField4 : {//done
        type : DataTypes.STRING
    },
    charField5 : {//done
        type : DataTypes.STRING
    },
    charField6 : {//done
        type : DataTypes.STRING
    },
    charField7 : {//done
        type : DataTypes.STRING
    },
    charField8 : {//done
        type : DataTypes.STRING
    },
    charField9 : {//done
        type : DataTypes.STRING
    },
    charField10 : {//done
        type : DataTypes.STRING
    },
    charField11 : {//done
        type : DataTypes.STRING
    },
    charField12 : {//done
        type : DataTypes.STRING
    },
    charField13 : {//done
        type : DataTypes.STRING
    },
    charField14 : {//done
        type : DataTypes.STRING
    },
    charField15 : {//done
        type : DataTypes.STRING
    },
    numericField1 : {//done
        type : DataTypes.STRING
    },
    numericField2 : {//done
        type : DataTypes.STRING
    },
    numericField3 : {//done
        type : DataTypes.STRING
    },
    numericField4 : {//done
        type : DataTypes.STRING
    },
    numericField5 : {//done
        type : DataTypes.STRING
    },
    numericField6 : {//done
        type : DataTypes.STRING
    },
    numericField7 : {//done
        type : DataTypes.STRING
    },
    numericField8 : {//done
        type : DataTypes.STRING
    },
    numericField9 : {//done
        type : DataTypes.STRING
    },
    numericField10 : {//done
        type : DataTypes.STRING
    },
    dateField1 : {//done
        type : DataTypes.STRING
    },
    dateField2 : {//done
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
    serialNumberPrefix : {//done
        type : DataTypes.STRING
    },
    serialNumberRangeStart : {//done
        type : DataTypes.STRING
    },
    serialNumberQuantity : {//done
        type : DataTypes.STRING
    },
    salesQuotationNumber : {//done
        type : DataTypes.STRING
    },
    deliveryOrderNumber :{//done
        type : DataTypes.STRING
    },
    salesOrderNumber :{//done
        type : DataTypes.STRING
    },
    error_line : {
        type : DataTypes.STRING
    },
    groupSeq : {
        type : DataTypes.STRING,
        allowNull: true
    },
    seq : {
        type : DataTypes.STRING,
        allowNull: true
    }
},{
    freezeTableName : true
});

detailSerialNumber.belongsTo(SalesInvoiceItems,{ onDelete : 'cascade' });
export default SalesInvoiceItems;