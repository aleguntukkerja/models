// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";

const SalesQuotationItem = db.define('sales_quotation_item', {
    quantity: {
        type: DataTypes.STRING
    },
    itemNo: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    itemUnitName: {
        type: DataTypes.STRING
    },
    unitPrice: {
        type: DataTypes.STRING
    },
    departmentName: {
        type: DataTypes.STRING
    },
    detailNotes: {
        type: DataTypes.STRING
    },
    itemCashDiscount: {
        type: DataTypes.STRING
    },
    itemDiscPercent: {
        type: DataTypes.STRING
    },
    salesmanListNumber: {
        type: DataTypes.STRING
    },
    salesmanListId: {
        type: DataTypes.STRING
    },
    salesmanListNumber: {
        type: DataTypes.STRING
    },
    groupSeq: {
        type: DataTypes.STRING
    },
    seq: {
        type: DataTypes.STRING
    },
    useTax1: {
        type: DataTypes.STRING
    },
    useTax2: {
        type: DataTypes.STRING
    },
    useTax3: {
        type: DataTypes.STRING
    },
    projectNo: {
        type: DataTypes.STRING
    },
    manualClosed: {
        type: DataTypes.BOOLEAN
    },
    dataClassification1Name: {
        type: DataTypes.STRING
    },
    dataClassification2Name: {
        type: DataTypes.STRING
    },
    dataClassification3Name: {
        type: DataTypes.STRING
    },
    dataClassification4Name: {
        type: DataTypes.STRING
    },
    dataClassification5Name: {
        type: DataTypes.STRING
    },
    dataClassification6Name: {
        type: DataTypes.STRING
    },
    dataClassification7Name: {
        type: DataTypes.STRING
    },
    dataClassification8Name: {
        type: DataTypes.STRING
    },
    dataClassification9Name: {
        type: DataTypes.STRING
    },
    dataClassification10Name: {
        type: DataTypes.STRING
    },
    salesQuotationId: {
        type: DataTypes.INTEGER
    },
    error_line: {
        type: DataTypes.STRING
    },
}, {
    freezeTableName: true
});

export default SalesQuotationItem;