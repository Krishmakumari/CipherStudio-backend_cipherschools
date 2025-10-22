const express = require('express');
const router = express.Router();
const {
  createProject,
  getAllProjects,
  getUserProjects,
  getProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

// Project routes
router.post('/', createProject);
router.get('/', getAllProjects);
router.get('/user/:userId', getUserProjects);
router.get('/project/:id', getProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

module.exports = router;