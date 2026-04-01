import { getDBConnection } from "../db/db.js";
export async function getCurrentUser(req, res){
  const db = await getDBConnection();
  try {
    const userId = req.session.userId
    if(!userId) return res.status(401).json({isLoggedIn: false})

    const user = await db.get(`SELECT name FROM users WHERE id = ?`, [ userId ])
    return res.json({isLoggedIn: true, name: user.name})
  } catch (error) {
      console.error('getCurrentUser error:', error)
      res.status(500).json({ error: 'Internal server error' })
  } finally{
      db.close()
  }
}