const { BlobServiceClient } = require('@azure/storage-blob');
const fs = require('fs');
require('dotenv').config();

// Create BlobServiceClient using connection string
const blobServiceClient = BlobServiceClient.fromConnectionString(
  `DefaultEndpointsProtocol=https;AccountName=${process.env.AZURE_STORAGE_ACCOUNT};AccountKey=${process.env.AZURE_STORAGE_KEY};EndpointSuffix=core.windows.net`
);

// Upload file to Azure Blob Storage
async function uploadFile(containerName, filePath, blobName) {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  const data = fs.readFileSync(filePath);
  await blockBlobClient.upload(data, data.length);
  
  return blockBlobClient.url;
}

// Upload buffer content to Azure Blob Storage
async function uploadBuffer(containerName, content, blobName) {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  const buffer = Buffer.from(content, 'utf8');
  await blockBlobClient.upload(buffer, buffer.length);
  
  return blockBlobClient.url;
}

// Download file content as string
async function downloadContent(containerName, blobName) {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  const downloadResponse = await blockBlobClient.download();
  const chunks = [];
  for await (const chunk of downloadResponse.readableStreamBody) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

// Download file from Azure Blob Storage
async function downloadFile(containerName, blobName, downloadPath) {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  await blockBlobClient.downloadToFile(downloadPath);
  return downloadPath;
}

// Delete file from Azure Blob Storage
async function deleteFile(containerName, blobName) {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  await blockBlobClient.deleteIfExists();
  return true;
}

module.exports = {
  uploadFile,
  uploadBuffer,
  downloadFile,
  downloadContent,
  deleteFile
};