const express = require("express");
const app = express();
const port = 3005;
const db = require('./models');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

db.sequelize.sync().then(() =>{
app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`)
});
});
