const mysql2=require('mysql2')

const dotenv=require('dotenv')
dotenv.config()

const pool=mysql2.createPool({
    host:process.env.MYSQL_HOST,
    user:process.env.MYSQL_USER,
    password:process.env.MYSQL_PASSWORD,
    database:process.env.MYSQL_DATABASE

}).promise()

async function testQuery(){
    try{
        const [result]=await pool.query('SELECT * FROM inventory')
        console.log(result)
        return result
    }
    catch(err){
        console.error("DB error:",err)
    }
}
const query=async ()=>{
    const testquery=await testQuery()
    console.log(testquery)
}
query()
