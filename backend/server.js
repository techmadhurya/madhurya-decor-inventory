const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.use("/images", express.static("images"));

app.get("/items", (req, res) => {
  res.json([
    {
      name: "Jhoola",
      description: "Wooden Jhoola with rope",
      price: 5000,
      quantity: 1,
      tags: ["jhoola", "photoBooth"],
      image: "/images/jhoola.jpg"
    },
    {
      name: "Round Tables",
      description: "Round Tables with Gold Brocade Cloth",
      price: 1500,
      quantity: 10,
      tags: ["table", "seating"],
      image: "/images/tables.jpg"
    }
  ]);
});

app.listen(5000, () => console.log("Server running"));