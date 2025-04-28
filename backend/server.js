require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const auth = require("./middleware/auth.js")
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(cookieParser());

app.use('/api/auth/login', require('./api/auth/login'));
app.use('/api/auth/register', require('./api/auth/register'));

app.use('/api/recipes', require('./api/recipes'));

// NOTE(alex): all endpoints beyond this function call will require a user session
app.use(auth);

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