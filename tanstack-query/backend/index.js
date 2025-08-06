import express from "express";
import products from "./products.js";
const app = express();

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`server is runnning on port http://localhost:${port}`);
});

app.get("/api/products", (req, res) => {
  res.send(products);
  // if (req.query.search) {
  //   const filterProducts = products.filter((product) =>
  //     product.description.includes(req.query.search)
  //   );
  //   res.send(filterProducts);
  //   return;
  // }

  // setTimeout(() => {
  //   res.send(products);
  // }, 3000);
});
// http://localhost:3000/api/products
