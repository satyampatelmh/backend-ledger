import app from "./app.js";
import connectToDB from "./config/db.js";

const port = process.env.PORT || 3000;
connectToDB();

app.get("/", (req, res) => {
  res.send("hiiii");
});

app.listen(port, () => console.log(`Server running on port ${port}`));
