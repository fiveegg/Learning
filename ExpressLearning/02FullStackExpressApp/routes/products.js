import { getProducts, getGenres } from '../controllers/productsControllers.js'
import express from 'express'

export const productsRouter = express.Router()

productsRouter.get('/', getProducts)

productsRouter.get('/genres', getGenres)
