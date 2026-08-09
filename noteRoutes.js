const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const auth = require('../middleware/auth');

// All note routes require authentication
router.use(auth);

router.post('/', noteController.createNote);
router.get('/', noteController.getNotes);
router.get('/:id', noteController.getNoteById);
router.put('/:id', noteController.updateNote);
router.patch('/:id/archive', noteController.toggleArchive);
router.delete('/:id', noteController.deleteNote);

module.exports = router;
