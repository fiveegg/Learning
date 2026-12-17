import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import {getDBConnection} from './db.js'

async function viewAllProducts() {
  const db = await getDBConnection()

  const cartTable = 'cart_items'

  try {
    const table = await db.all('SELECT * FROM ${cartTable}')
    console.table(table)
  } catch (err) {
    console.error('Error fetching products:', err.message)
  } finally {
    await db.close()
  }
}

viewAllProducts()
