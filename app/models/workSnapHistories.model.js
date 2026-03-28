//import connectDB from './mysqlDatabase.js';
import connectDB from './sequelize.js';
import { Sequelize, DataTypes } from 'sequelize';
import { Op, fn, col, where } from 'sequelize';
import workSnapActivityHistories from '../models/workSnapActivityHistories.model.js';

const workSnapHistories = connectDB.define('work_snap_histories', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  task_type: DataTypes.TINYINT,
  task_id:DataTypes.INTEGER,
  project_id:DataTypes.INTEGER,
  active_value: {
    type: DataTypes.STRING(255), // VARCHAR equivalent
  },
  image: {
    type: DataTypes.STRING(255), // VARCHAR equivalent
  },
  time_range: {
    type: DataTypes.STRING(255), // VARCHAR equivalent
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'work_snap_histories',
  timestamps: false,
  createdAt: 'created_at', // ✅ Map Sequelize field names
  updatedAt: 'updated_at',
});


//workSnapHistories.hasMany(workSnapActivityHistories, {foreignKey:'work_snap_historie_id', as:'activities'});

// Define relation
workSnapHistories.hasMany(workSnapActivityHistories, {
  foreignKey: 'work_snap_historie_id',
  as: 'activities',
});

workSnapActivityHistories.belongsTo(workSnapHistories, {
  foreignKey: 'work_snap_historie_id',
  as: 'history',
});

// Define method to fetch joined data
workSnapHistories.snapList = async (year, month, userId) => {
  const datePattern = `${year}-${month.padStart(2, '0')}`;

  const results = await workSnapHistories.findAll({
    where: {
      user_id: userId,
      [Op.and]: [
        where(fn('DATE_FORMAT', col('work_snap_histories.created_at'), '%Y-%m'), datePattern),
      ],
    },
    include: [
      {
        model: workSnapActivityHistories,
        as: 'activities',
      },
    ],
    order: [['time_range', 'ASC']],
  });

  return results;
};

export default workSnapHistories;
