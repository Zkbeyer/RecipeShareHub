const express = require('express');
const router = express.Router();
const Recipe = require('../../models/Recipe');
import { verifyUserSession } from '../middleware/auth.js';

//NOTE(zack): delete a recipe
router.delete('/', verifyUserSession, async (req, res) => {
    try {
        await Recipe.deleteOne({ uniqueID: req.query.uniqueID }); // NOTE(zack): delete a recipe by uniqueID
        res.json({ message: "Recipe deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});