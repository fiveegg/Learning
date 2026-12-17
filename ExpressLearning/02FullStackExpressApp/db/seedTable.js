import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import { vinyl } from './data.js'
import {getDBConnection} from './db.js'

async function viewAllProducts() {

  const db = await getDBConnection()

  try {
    await db.exec('BEGIN TRANSACTION')

    for (const { title, artist, price, image, year, genre, stock } of vinyl) {
      await db.run(`
        INSERT INTO products (title, artist, price, image, year, genre, stock)
        VALUES (?,?,?,?,?,?,?)`,
        [title, artist, price, image, year, genre, stock]
      )
    }

    await db.exec('COMMIT')
    console.log('All records inserted successfully.')

  } catch (err) {
    await db.exec('ROLLBACK')
    console.error('Error fetching products:', err.message)
  } finally {
    await db.close()
    console.log('Database connection closed.')
  }
}

 await viewAllProducts()
