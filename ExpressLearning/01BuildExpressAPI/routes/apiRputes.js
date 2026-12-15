import { getAllData } from "../controllers/getAllData"
import { getDataByPathParams } from "../controllers/getDataByPathParams"
import express from 'express'

export const apiRouter = express.Router()

apiRouter.get('/', getAllData)

apiRouter.get('/:field/:term', getDataByPathParams)
