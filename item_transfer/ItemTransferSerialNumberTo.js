import { DataTypes } from 'sequelize';
import db from "../../config/Database.js";
import ItemTransferItemTo from './ItemTransferItemTo.js';

const ItemTransferSerialNumberTo = db.define('item_transfer_serial_number_to', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false
  },
  aolId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  expiredDate: {
    type: DataTypes.STRING,
    allowNull: true
  },
  quantity: {
    type: DataTypes.STRING,
    allowNull: true
  },
  serialNumberNo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  itemTransferItemToId: {
    type: DataTypes.INTEGER,
    references: {
      model: ItemTransferItemTo,  // Nama tabel yang direferensikan
      key: 'id'                        // Kolom yang direferensikan
    },
    onDelete: 'CASCADE'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  freezeTableName : true,
  timestamps: true  // Untuk memastikan kolom `createdAt` dan `updatedAt` di-generate otomatis
});

ItemTransferSerialNumberTo.belongsTo(ItemTransferItemTo, {
    onDelete: "CASCADE",
})

export default ItemTransferSerialNumberTo;
