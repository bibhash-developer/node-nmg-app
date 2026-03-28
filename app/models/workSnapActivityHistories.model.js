//import connectDB from './mysqlDatabase.js';
import connectDB from './sequelize.js';
import { DataTypes } from 'sequelize';
import workSnapHistories from '../models/workSnapHistories.model.js';

const workSnapActivityHistories = connectDB.define('work_snap_activity_histories', {
    work_snap_historie_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    time: DataTypes.STRING(255),
    date: DataTypes.DATE,
    keyboard: DataTypes.INTEGER,
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'work_snap_activity_histories',
    timestamps: false,
  });
  
//   workSnapHistories.hasMany(workSnapActivityHistories, {
//     foreignKey: 'work_snap_historie_id',
//     as: 'activities',
//   });
  
//   workSnapActivityHistories.belongsTo(workSnapHistories, {
//     foreignKey: 'work_snap_historie_id',
//     as: 'work_snap_history',
//   });


export default workSnapActivityHistories;