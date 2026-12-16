import {getDBConnection} from '../db/db.js'


export async function getGenres() {
  const db = await getDBConnection()

  try {
    const genreRows = await db.all(`SELECT DISTINCT genre FROM products`)
    const genres = genreRows.map(row => row.genre)
    res.json(genres)
  } catch (err) {
    res.status(500).json({error: 'Failed to fetch genres', details: err.message})
  }
}

export async function getProducts() {
  try {
    const db = await getDBConnection()

    let query = 'SELECT * from products'
    let params = []

    const { genre } = req.query

    if (genre) {
      query += `WHERE genre = ?`
      params.push(genre)
    }

    const products = db.all(query,params)
    res.json(products)
    console.log('products')
  }catch (err) {
      res.status(500).json({error: 'Failed to fetch products', details: err.message})
    }
}
