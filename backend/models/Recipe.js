const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  ingredients: [String],
  instructions: { type: String, required: true },
  imageURL: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  uniqueID: { type: String, required: true , unique: true },
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);