import connectDB from '../models/mysqlDatabase.js';

const User = {
    create : async (userData, callback) =>{
      const sql = "insert into users set ?";
      const [results] = await connectDB.query(sql, userData);
      callback(null, results);
    },

    userVerify: async (userData, callback) =>{
      const sql = "SELECT * FROM users WHERE ?";
      const [results] = await connectDB.query(sql, [userData]);
      callback(null, results);
    },

    userList: async (callback)=>{
      const sql = "SELECT * FROM users";
      const [results] = await connectDB.query(sql);
      callback(null, results);
    },
    designationList: async (limit, offset, req)=>{

      let sql = `SELECT * FROM designations WHERE 1=1`;
      const params = [];

      // Filters
      if (req.query.name) {
        sql += ` AND name LIKE ?`;
        params.push(`%${req.query.name}%`);
      }

      if (req.query.department) {
        sql += ` AND department_name LIKE ?`;
        params.push(`%${req.query.department}%`);
      }

      if (req.query.startDate) {
        sql += ` AND DATE(created_at) >= ?`;
        params.push(req.query.startDate);
      }

      if (req.query.endDate) {
        sql += ` AND DATE(created_at) <= ?`;
        params.push(req.query.endDate);
      }

      // Pagination
      sql += ` LIMIT ? OFFSET ?`;
      params.push(Number(limit), Number(offset));

      const [results] = await connectDB.query(sql, params);
      return results
    },
    designationCount: async () => {
      const sql = "SELECT COUNT(*) AS total FROM designations";
      const [[row]] = await connectDB.query(sql);
      return row.total;
    },
    departmentList: async () => {
      const sql = "SELECT DISTINCT department_name FROM designations";
      const [results] = await connectDB.query(sql);

      //console.log(results);
      return results;
    },
    createDesignation: async (userData, callback) => {
      const sql = "insert into designations set ?";
      const [results] = await connectDB.query(sql, userData);
      callback(null, results);
    },
    departmentDelete: async (id, callback) =>{
      const sql = "DELETE FROM designations WHERE id = ?";
      const [results] = await connectDB.query(sql, [id]);
      callback(null, results);
    },
    departmentChangeStatus: async (id, callback) =>{
      const sql = "UPDATE designations SET status = IF(status = 1, 0, 1) WHERE id = ?";
      const [results] = await connectDB.query(sql, [id]);
      callback(null, results);
    },
    departmentEdit: async (id, callback) =>{
      const sql = "SELECT * FROM designations WHERE id = ?";
      const [results] = await connectDB.query(sql, [id]);
      callback(null, results);
    },
    designationUpdate: async (userData, id, callback) =>{
      const sql = `UPDATE designations SET department_id = ?, department_name = ?, name = ?, \`desc\` = ?, image = ?, file = ?, status = ?, created_at = ? WHERE id = ?`;
      const [results] = await connectDB.query(sql, [userData.department_id, userData.department_name, userData.name, userData.desc, userData.image, userData.file, userData.status, userData.created_at, id]);
      callback(null, results);
    }
};


export default User;