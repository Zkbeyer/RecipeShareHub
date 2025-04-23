require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());

app.use('/routes/recipies', require('./routes/recipes'));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to DB');
})
.catch((err) => {
    console.log("mongoose connection error", err);
})



app.listen(port, () => {
    console.log('Listening on port', port);
});