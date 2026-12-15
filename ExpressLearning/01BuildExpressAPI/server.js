import express from 'express'
import { startups } from './data/data.js'

const PORT = 8000

const celebrity = {
  type: "action hero",
  name: "JSON Statham"
}

const app = express()

app.get('/api', (req, res) => {
  let filteredData = startups

  const { industry, country, continent, is_seeking_funding, has_mvp } = req.query

  if (industry) {
    filteredData = filteredData.filter( startup =>
      startup.industry.toLowerCase() === industry.toLowerCase()
    )
  }

  if (country) {
    filteredData = filteredData.filter( startup =>
      startup.country.toLowerCase() === country.toLowerCase()
    )
  }

  if (continent) {
    filteredData = filteredData.filter( startup =>
      startup.continent.toLowerCase() === continent.toLowerCase()
    )
  }

  if (is_seeking_funding) {
    filteredData = filteredData.filter( startup =>
      startup.is_seeking_funding === JSON.parse(is_seeking_funding.toLowerCase())
    )
  }

  if (has_mvp) {
    filteredData = filteredData.filter( startup =>
      startup.has_mvp === JSON.parse(has_mvp.toLowerCase())
    )
  }
  res.json(startups)
})

app.get('/api/:field/:term', (req, res) => {
  const { feild, term } = req.params
  const allowedFields = ['country', 'continent', 'industry']

  const filteredData = startups.filter(
    startup => startup[feild].toLowerCase() === term.toLowerCase()
  )

  if (!allowedFields.includes(field)) {
    return res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
  }

  res.json(filteredData)
})

app.listen(PORT, () => console.log(`server connected on port ${PORT}`))
