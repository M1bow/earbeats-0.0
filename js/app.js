import express from "express";
import cors from "cors";
import {
  getProduct,
  getUser,
  getProducts,
  insertUser,
  getTypeProducts,
} from "./database.js";

const app = express();
app.use(cors());
const port = 3000;

app.use(express.json());

app.get("/products", async (req, res) => {
  const results = await getProducts();
  res.send(results);
});

app.get("/products/:type", async (req, res) => {
  const type = req.params.type;
  const results = await getTypeProducts(type);
  res.send(results);
});

app.get("/products/:type/:id", async (req, res) => {
  const type = req.params.type;
  const id = req.params.id;
  const result = await getProduct(type, id);
  res.send(result);
});

app.get("/users/:username", async (req, res) => {
  const username = req.params.username;
  const result = await getUser(username);
  res.status(201).send(result);
});

app.use((err, req, res, next) => {
  console.log(err.stack);
  res.status(500).send("something broke!");
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});

//app.post("/clients", async (req, res) => {
//   const { username, firstName, lastName, email, password } = req.body;
//   const client = await insertClient(
//     username,
//     firstName,
//     lastName,
//     email,
//     password
//   );
//   req.send(client);
// });
