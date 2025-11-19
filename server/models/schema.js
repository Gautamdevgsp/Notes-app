const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://gautamsharma5144_db_user:G6YkC5Fm7JyxQmBo@notes-cluster.2izpgrj.mongodb.net/?appName=Notes-cluster");


const NoteSchema = new mongoose.Schema({
    title: String,
    content: String,
    createdAt: { type: Date, default: Date.now },
});
const Note = mongoose.model('Note', NoteSchema);


module.exports = Note