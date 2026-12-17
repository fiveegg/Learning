import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export async function getDBConnection() {

  const dbpath = path.join(import.meta.dirname, 'database.db')

  return open({
    filename: dbpath,
    driver: sqlite3.Database
  })
}
