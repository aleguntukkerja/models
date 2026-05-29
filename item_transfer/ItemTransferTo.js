import { DataTypes } from 'sequelize';
import db from "../../config/Database.js";
import ItemTransfer from './ItemTransfer';

const ItemTransferTo = db.define('item_transfer_to', {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER
  },
  noSetting: {
    type: DataTypes.STRING
  },
  companyId: {
    type: DataTypes.INTEGER
  },
  errorLine: {
    type: DataTypes.TEXT('long')
  },
  isStatus: {
    type: DataTypes.INTEGER
  },
  warehouse: {
    type: DataTypes.STRING,
  },
  referenceWarehouse: {
    type: DataTypes.STRING,
  },
  transactionDate: {
    type: DataTypes.STRING
  },
  transferNumber: {
    type: DataTypes.STRING
  },
  itemTransferType: {
    type: DataTypes.STRING
  },
  symbol: {
    type: DataTypes.STRING
  },
  botName: {
    type: DataTypes.STRING
  },
  fromItemTransferNumber: {
    type: DataTypes.STRING
  },
  differenceItemTransferAccountNumber: {
    type: DataTypes.STRING
  },
  branch: {
    allowNull: true,
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  },
  discountPercent: {
    allowNull: true,
    type: DataTypes.STRING
  },
  discountFixed: {
    allowNull: true,
    type: DataTypes.STRING
  },
  charField1: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField2: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField3: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField4: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField5: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField6: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField7: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField8: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField9: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  charField10: {
    allowNull: true,
    type: DataTypes.TEXT
  },
  totalAmount: {
    allowNull: true,
    type: DataTypes.INTEGER,
  },
  itemTransferId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: ItemTransfer, // Nama model referensi
      key: 'id' // Primary key dari tabel yang direferensikan
    }
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE
  },
  updatedAt: {
    allowNull: false,
    type: DataTypes.DATE
  }
}, {
  freezeTableName : true,
  timestamps: true // Jika kamu memiliki `createdAt` dan `updatedAt`
});

ItemTransferTo.belongsTo(ItemTransfer, { foreignKey: "itemTransferId", onDelete: "cascade" });
ItemTransfer.hasMany(ItemTransferTo);

export default ItemTransferTo;
