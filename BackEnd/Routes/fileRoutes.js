import express from 'express';
import { fileController } from '../Controllers/fileController/fileController.js';
import { upload } from '../MiddleWare/textExtracter.js';

export const fileRoutes = express.Router();

fileRoutes.post('/upload', upload.single('file') , fileController)