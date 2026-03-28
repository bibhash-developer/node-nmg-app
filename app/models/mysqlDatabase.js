import mysql from 'mysql2';

const mysqlConnection = mysql.createConnection({
  host : 'localhost',
  user : 'root',
  password : 'Admin@1234',
  database : 'node-nmg-app'
}).promise();

mysqlConnection.connect((err)=>{
    
    if(err){
      console.error('Error connecting: ' + err.stack);
    }
    console.log('Connected as id ' + mysqlConnection.threadId);
});

export default mysqlConnection;
