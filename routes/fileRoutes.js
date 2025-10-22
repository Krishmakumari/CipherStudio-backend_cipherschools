const express = require('express');
const router = express.Router();
const {
  createFile,
  getFile,
  getProjectFiles,
  getAllFiles,
  updateFile,
  deleteFile
} = require('../controllers/fileController');

// File routes
router.post('/', createFile);
router.get('/', getAllFiles);
router.get('/project/:projectId', getProjectFiles);
router.get('/:id', getFile);
router.put('/:id', updateFile);
router.delete('/:id', deleteFile);

module.exports = router;