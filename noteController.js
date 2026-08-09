const Note = require('../models/Note');

// Create a new note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const note = new Note({
      title,
      content,
      owner: req.user._id
    });

    await note.save();
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all notes for the authenticated user
const getNotes = async (req, res) => {
  try {
    // Only return notes that are not soft-deleted
    const notes = await Note.find({ owner: req.user._id, isDeleted: false });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single note by ID
const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user._id, isDeleted: false })
      .populate('owner', 'username'); // Demonstrate Note -> User populate

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a note
const updateNote = async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['title', 'content'];
  const isValidOperation = updates.every(update => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).json({ error: 'Invalid updates' });
  }

  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user._id, isDeleted: false });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    updates.forEach(update => note[update] = req.body[update]);
    await note.save();

    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Archive / Unarchive a note
const toggleArchive = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user._id, isDeleted: false });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    note.isArchived = !note.isArchived;
    await note.save();

    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Soft-delete a note
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, owner: req.user._id, isDeleted: false });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Soft delete
    note.isDeleted = true;
    await note.save();

    res.json({ message: 'Note deleted successfully', note });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  toggleArchive,
  deleteNote
};
