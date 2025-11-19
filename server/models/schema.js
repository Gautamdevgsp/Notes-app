const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/notes");


const NoteSchema = new mongoose.Schema({
    title: String,
    content: String,
    createdAt: { type: Date, default: Date.now },
});
const Note = mongoose.model('Note', NoteSchema);


module.exports = Note