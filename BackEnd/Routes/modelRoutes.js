import express from 'express'
import { reqModel } from '../Controllers/modelController/modelController.js'

export const modelRoutes = express.Router()

modelRoutes.post('/generate', reqModel)