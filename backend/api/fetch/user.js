const express = require('express');
const router = express.Router();
const User = require('../../models/User');
const Recipe = require('../../models/Recipe');
import { verifyUserSession } from '../middleware/auth.js';

//returns username and all recipies the user has made
router.get('/', verifyUserSession, async (req, res) => {
    try {
        const user = await User.findOne({ token: req.cookies['auth'] });
        const userInfo = { username: user.username, recipes: await Recipe.find({ createdBy: user._id }) };// NOTE(zack): find all recipes for a user
        res.json(userInfo);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});