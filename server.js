const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const app = express();

app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "layouts/layout");

app.use(express.static("public"));

const staticRoutes = require("./routes/static");
app.use(staticRoutes);

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
