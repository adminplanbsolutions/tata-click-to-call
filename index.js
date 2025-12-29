import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

app.post("/make-call", async (req, res) => {
  const { customer_phone } = req.body;

  console.log("Call request for:", customer_phone);
  res.json({ status: "received" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Running on port", PORT);
});
