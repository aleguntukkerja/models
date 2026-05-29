// Import Tools
import {DataTypes, Sequelize} from "sequelize";
import db from "../../config/Database.js";
const {dataType} = Sequelize;

const BillOfMaterialProcessTo = db.define('bill_of_material_process_to', {
    subCon: {
        type: DataTypes.STRING
    },
    instruction: {
        type: DataTypes.STRING
    },
    sortNumber: {
        type: DataTypes.STRING
    },
    processCategoryName: {
        type: DataTypes.STRING
    },
    billOfMaterialId: {
        type: DataTypes.INTEGER
    },
}, {
    freezeTableName: true
});

export default BillOfMaterialProcessTo;