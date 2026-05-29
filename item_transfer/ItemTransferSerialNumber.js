import { DataTypes } from 'sequelize';
import db from "../../config/Database.js";
import ItemTransferItem from './ItemTransferItem';

const ItemTransferSerialNumber = db.define('item_transfer_serial_number', {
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
  itemTransferItemId: {
    type: DataTypes.INTEGER,
    references: {
      model: ItemTransferItem,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  freezeTableName : true,
  timestamps: true,
});

ItemTransferSerialNumber.belongsTo(ItemTransferItem, { onDelete: "CASCADE" });
ItemTransferItem.hasMany(ItemTransferSerialNumber);

export default ItemTransferSerialNumber;
