import { DataTypes } from 'sequelize';
import db from "../../config/Database.js";
import ItemTransferTo from './ItemTransferTo';

const ItemTransferItemTo = db.define('item_transfer_item_to', {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER
  },
  itemCode: {
    type: DataTypes.STRING
  },
  itemName: {
    type: DataTypes.STRING
  },
  quantity: {
    type: DataTypes.STRING
  },
  unit: {
    type: DataTypes.STRING
  },
  unitPrice: {
    type: DataTypes.STRING,
  },
  salesOrderNo: {
    type: DataTypes.STRING,
  },
  itemDiscountPercent: {
    type: DataTypes.STRING,
  },
  itemDiscountFixed: {
    type: DataTypes.STRING
  },
  priceTotal: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  },
  department: {
    type: DataTypes.STRING
  },
  project: {
    type: DataTypes.STRING
  },
  useTax: {
    type: DataTypes.INTEGER
  },
  dataClassification1: {
    type: DataTypes.TEXT
  },
  dataClassification2: {
    type: DataTypes.TEXT
  },
  dataClassification3: {
    type: DataTypes.TEXT
  },
  dataClassification4: {
    type: DataTypes.TEXT
  },
  dataClassification5: {
    type: DataTypes.TEXT
  },
  dataClassification6: {
    type: DataTypes.TEXT
  },
  dataClassification7: {
    type: DataTypes.TEXT
  },
  dataClassification8: {
    type: DataTypes.TEXT
  },
  dataClassification9: {
    type: DataTypes.TEXT
  },
  dataClassification10: {
    type: DataTypes.TEXT
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE
  },
  updatedAt: {
    allowNull: false,
    type: DataTypes.DATE
  },
  itemTransferToId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: ItemTransferTo, // Nama tabel yang direferensikan
      key: 'id' // Kolom yang direferensikan
    }
  }
}, {
  freezeTableName : true,
  timestamps: true
});

ItemTransferItemTo.belongsTo(ItemTransferTo, {
    foreignKey: "itemTransferToId",
    onDelete: "CASCADE"
})
ItemTransferTo.hasMany(ItemTransferItemTo);

export default ItemTransferItemTo;
