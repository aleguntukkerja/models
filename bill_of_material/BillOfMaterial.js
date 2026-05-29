import {DataTypes} from "sequelize";
import db from "../../config/Database.js";
import BillOfMaterialGroup from "./BillOfMaterialGroup.js";
import BillOfMaterialItem from "./BillOfMaterialItem.js";
import BillOfMaterialExpense from "./BillOfMaterialExpense.js";
import BillOfMaterialExtra from "./BillOfMaterialExtra.js";
import BillOfMaterialProcess from "./BillOfMaterialProcess.js";

const BillOfMaterial = db.define('bill_of_material', {
    error_line: {
        type: DataTypes.TEXT('long')
    },
    aolId: {
        type: DataTypes.INTEGER
    },
    branchId: {
        type: DataTypes.STRING
    },
    branchName: {
        type: DataTypes.STRING
    },
    number: {
        type: DataTypes.STRING
    },
    itemNo: {
        type: DataTypes.STRING
    },
    itemName: {
        type: DataTypes.STRING
    },
    quantity: {
        type: DataTypes.STRING
    },
    transDate: {
        type: DataTypes.STRING
    },
    transDateFormat: {
        type: DataTypes.DATE
    },
    description: {
        type: DataTypes.TEXT('long')
    },
    suspended: {
        type: DataTypes.STRING
    },
    secondQualityProduct: {
        type: DataTypes.TEXT
    },
    totalMaterial: {
        type: DataTypes.STRING
    },
    totalExpense: {
        type: DataTypes.STRING
    },
    totalAmount: {
        type: DataTypes.STRING
    },
    typeAutonumber: {
        type: DataTypes.INTEGER
    },
    typeAutonumberName: {
        type: DataTypes.STRING
    },
    charField1: {
        type: DataTypes.STRING
    },
    charField2: {
        type: DataTypes.STRING
    },
    charField3: {
        type: DataTypes.STRING
    },
    charField4: {
        type: DataTypes.STRING
    },
    charField5: {
        type: DataTypes.STRING
    },
    charField6: {
        type: DataTypes.STRING
    },
    charField7: {
        type: DataTypes.STRING
    },
    charField8: {
        type: DataTypes.STRING
    },
    charField9: {
        type: DataTypes.STRING
    },
    charField10: {
        type: DataTypes.STRING
    },
    numericField1: {
        type: DataTypes.STRING
    },
    numericField2: {
        type: DataTypes.STRING
    },
    numericField3: {
        type: DataTypes.STRING
    },
    numericField4: {
        type: DataTypes.STRING
    },
    numericField5: {
        type: DataTypes.STRING
    },
    numericField6: {
        type: DataTypes.STRING
    },
    numericField7: {
        type: DataTypes.STRING
    },
    numericField8: {
        type: DataTypes.STRING
    },
    numericField9: {
        type: DataTypes.STRING
    },
    numericField10: {
        type: DataTypes.STRING
    },
    dateField1: {
        type: DataTypes.STRING
    },
    dateField2: {
        type: DataTypes.STRING
    },
    status: {
        type: DataTypes.INTEGER
    },
    companyId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
})

BillOfMaterial.hasMany(BillOfMaterialItem, { onDelete: 'cascade' });
BillOfMaterial.hasMany(BillOfMaterialExpense, { onDelete: 'cascade' });
BillOfMaterial.hasMany(BillOfMaterialExtra, { onDelete: 'cascade' });
BillOfMaterial.hasMany(BillOfMaterialProcess, { onDelete: 'cascade' });
BillOfMaterialItem.belongsTo(BillOfMaterial);
BillOfMaterialExpense.belongsTo(BillOfMaterial);
BillOfMaterialExtra.belongsTo(BillOfMaterial);
BillOfMaterialProcess.belongsTo(BillOfMaterial);

export default BillOfMaterial;