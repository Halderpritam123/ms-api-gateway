const express = require("express");
require("dotenv").config();

const userRoutes = require("./routes/user.routes");
const orderRoutes = require("./routes/order.routes");

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/orders", orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
