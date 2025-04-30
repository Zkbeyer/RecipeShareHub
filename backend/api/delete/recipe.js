const express = require('express');
const router = express.Router();
const Recipe = require('../../models/Recipe');

//NOTE(zack): delete a recipe
router.delete('/', async (req, res) => {
    try {
        const ID = req.body.uniqueID;
        console.log(ID);
        const recipe = await Recipe.findOne({uniqueID: ID});
        if(!recipe){
            res.status(404).json({message: "No Recipe Found"})
        }
        await Recipe.deleteOne({uniqueID: ID});
        res.json({ message: "Recipe deleted" });
    } catch (err) {
        console.error("An exception occurred:\n" + error)
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;