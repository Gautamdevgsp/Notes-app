const express = require("express");
const cors = require("cors");
const Note = require("./models/schema");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', () =>{
    res.send("hello from server");
}
app.post('/api/notes', async (req, res) => {
    try {
        const newNote = new Note(req.body);
        await newNote.save();
        res.status(201).json(newNote);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create note' });
    }
});

// GET all notes
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await Note.find();   // <-- Fetch ALL notes
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});


  // DELETE a note by ID
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ message: "Note deleted successfully", note: deletedNote });

  } catch (err) {
    res.status(500).json({ error: "Failed to delete note" });
  }
});


// UPDATE a note by ID
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { title, content } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }   // return updated document
    );

    if (!updatedNote) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json(updatedNote);
    
  } catch (err) {
    res.status(500).json({ error: "Failed to update note" });
  }
});

// Get single note
app.get("/api/notes/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ error: "Note not found" });

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


app.listen(3500, function () {
  console.log("Server is running");
});
