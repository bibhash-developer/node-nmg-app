import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('node-nmg-app', 'root', 'Admin@1234', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false, // disable logs for cleaner output
});

export default sequelize;
