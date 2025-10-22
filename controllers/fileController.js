const File = require('../models/File');
const crypto = require('crypto');

// Temporarily disable Azure storage for testing
const AZURE_ENABLED = false;

// Create file or folder
exports.createFile = async (req, res) => {
  try {
    const { projectId, parentId, name, type, content } = req.body;
    
    let blobName = null;
    
    // Only try Azure if enabled and configured
    if (AZURE_ENABLED && type === 'file' && content !== undefined) {
      // Azure storage code would go here
      blobName = `${projectId}/${crypto.randomUUID()}-${name}`;
    }
    
    // Save file metadata to MongoDB
    const file = new File({
      projectId,
      parentId: parentId || null,
      name,
      type,
      blobName
    });
    
    await file.save();
    res.status(201).json({ success: true, data: file });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all files
exports.getAllFiles = async (req, res) => {
  try {
    const files = await File.find().populate('projectId', 'name').sort({ updatedAt: -1 });
    res.json({ success: true, data: files });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all files in a project
exports.getProjectFiles = async (req, res) => {
  try {
    const { projectId } = req.params;
    const files = await File.find({ projectId }).sort({ type: 1, name: 1 });
    res.json({ success: true, data: files });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get file/folder details
exports.getFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ success: false, error: 'File not found' });
    }
    
    let content = null;
    
    // For now, return placeholder content since Azure is disabled
    if (file.type === 'file') {
      content = '// File content stored in Azure (currently disabled for testing)';
    }
    
    res.json({ 
      success: true, 
      data: { ...file.toObject(), content } 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update file content or rename
exports.updateFile = async (req, res) => {
  try {
    const { name, content } = req.body;
    const file = await File.findById(req.params.id);
    
    if (!file) {
      return res.status(404).json({ success: false, error: 'File not found' });
    }
    
    // Update name if provided
    if (name) {
      file.name = name;
    }
    
    // Azure update would go here when enabled
    
    await file.save();
    res.json({ success: true, data: file });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete file/folder
exports.deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ success: false, error: 'File not found' });
    }
    
    // Azure delete would go here when enabled
    
    // Delete from MongoDB
    await File.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};