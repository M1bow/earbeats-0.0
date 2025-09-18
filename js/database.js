import mysql from "mysql2";

const pool = mysql
  .createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "earbeats",
  })
  .promise();

export async function getProducts() {
  const [result] = await pool.query(`select * from products`);
  return result;
}

export async function getTypeProducts(type) {
  const [result] = await pool.query(`select * from products where type = ?`, [
    type,
  ]);
  return result;
}

export async function getProduct(type, id) {
  const [rows] = await pool.query(
    `select * from products where product_id = ? and type =?`,
    [id, type]
  );
  return rows[0];
}

export async function getUser(user_name) {
  const [rows] = await pool.query(`select * from users where user_name= ?`, [
    user_name,
  ]);
  return rows[0];
}

export async function insertUser(
  username,
  firstName,
  lastName,
  email,
  password
) {
  const result = await pool.query(
    `insert into users (user_name,password, first_name, last_name, email, points) values (?,?,?,?,?,0)`,
    [username, password, firstName, lastName, email]
  );
  return result;
}

//const user = await insertUser("test", "test", "tst", "tst@gmail.com", "test");
//const item = await getProducts();
//const user = await getUser("test");
//console.log(item);
