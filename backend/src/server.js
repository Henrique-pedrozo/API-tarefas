const app = require("./app");
require("dotenv").config();
// const dotenv = require('dotenv');
// dotenv.config();
// const PORT = process.dotenv.PORT;
const PORT = process.env.PORT || 3333;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
