import { getDBConnection } from "../db/db.js"
export async function getGenres(req, res) {
  const db = await getDBConnection()
  try {
    const distinctGenre = await db.all(`SELECT DISTINCT genre FROM products`)
    const genres = distinctGenre.map(row => row.genre)
    res.json(genres)
  } catch (error) {
    console.error('Error fetching genres:', error)
    res.status(500).json({ error: 'Internal server error' })
  } finally {
    await db.close()
  }

}

export async function getProducts(req, res) {
    const db = await getDBConnection()
    let query = `SELECT * FROM products`
    const { genre, search } = req.query
    const parameters = []
    if (genre) {
      query += ` WHERE genre = ?`
      parameters.push(genre)
    }
    else if (search) {
      query += ` WHERE (title LIKE ? OR artist LIKE ? OR genre LIKE ?)`
      parameters.push(`%${search}%`, `%${search}%`, `%${search}%`)
    }
  try {
    const productRows = await db.all(query, parameters)
    res.json(productRows)
  } catch (error) {
    console.error('Error fetching products:', error)
    res.status(500).json({ error: 'Internal server error' })
  } finally {
    await db.close()
  }
}