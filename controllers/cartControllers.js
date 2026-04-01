import { getDBConnection } from "../db/db.js";

export async function addToCart(req, res){
  const db = await getDBConnection();
  const user_id = parseInt(req.session.userId, 10)
  const {productId} = req.body

  try {
    const findItem = await db.get(`SELECT * FROM cart_items WHERE product_id = ? AND user_id = ?`, [productId, user_id])
    if(findItem){
      await db.run(`UPDATE cart_items SET quantity = quantity + 1 WHERE id = ?`, [findItem.id])
    } else {
      await db.run(`INSERT INTO cart_items(user_id, product_id) VALUES(?, ?)`, [ user_id, productId])
    }

    return res.json({ message: "Added to Cart"})


  } catch (error) {
    
      console.error('addToCart error:', error)
      res.status(500).json({ error: 'Internal server error' })
  } finally{
    await db.close()
  }
}

export async function getCartCount(req, res) {
  const userId = parseInt(req.session.userId, 10)

  const db = await getDBConnection();

  try{
    const cartCount = await db.get(`SELECT SUM(quantity) as totalItem FROM cart_items WHERE user_id = ?`, [ userId ])
      return res.json({totalItems: cartCount.totalItem || 0})
    

    
  }catch (error) {
      console.error('get cart count error:', error)
      res.status(500).json({ error: 'Internal server error' })
  } finally{
    await db.close()
  }
  
}


export async function getAll(req, res){
  const db = await getDBConnection();

  try{
  
    const carts = await db.all(`SELECT cart_items.id as cartItemId, quantity, title, artist, price FROM cart_items FULL JOIN products ON cart_items.product_id = products.id WHERE user_id = ?`, [req.session.userId])
  
    return res.json({items: carts})
  } catch(error){
      console.error('get all cart:', error)
      res.status(500).json({ error: 'Internal server error' })
  } finally{
    await db.close()
  }
}

export async function deleteItem(req, res){
  const db = await getDBConnection();
  const itemId = req.params.itemId
  const userId = req.session.userId

  try {
    const existing = await db.get(`SELECT * FROM cart_items WHERE id = ? AND user_id = ?`, [ itemId, userId]);

    if(!existing){
      return res.status(400).json({error: "Cart does not exist"})
    }
    await db.run(`DELETE FROM cart_items WHERE id = ? AND user_id = ?`, [itemId, userId]);
    return res.status(204).send()
  } catch (error) {
    console.error('delete cart:', error)
      res.status(500).json({ error: 'Internal server error' })
  } finally{
    await db.close()
  }
}

export async function deleteAll(req, res) {
  const db = await getDBConnection()

  try {

   await db.run(`DELETE FROM cart_items WHERE user_id = ? `, [req.session.userId])

   return res.status(204).send()
  } catch (error) {
    
    console.error('delete cart:', error)
    res.status(500).json({ error: 'Internal server error' })
  } finally{
    await db.close()
  }
}