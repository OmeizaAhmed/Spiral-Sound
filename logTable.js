import { getDBConnection } from './db/db.js'

async function logTable() {
  const db = await getDBConnection()

  const tableName = 'cart_items'

  try { 
    const table = await db.all(`SELECT * FROM ${tableName}`)
    console.table(table)

  } catch (err) {

    console.error('Error fetching table:', err.message)

  } finally {

    await db.close()

  }
}


async function testTable() {
  const db = await getDBConnection()

  const tableName = 'cart_items'

  try { 
    const table = await db.all(`SELECT cart_items.id as cartItemId, sum(quantity) as quantity, title, artist, price FROM ${tableName} FULL JOIN products ON cart_items.product_id = products.id WHERE user_id = 8 GROUP BY(product_id)`)
    console.table(table)

  } catch (err) {

    console.error('Error fetching table:', err.message)

  } finally {

    await db.close()

  }
}

testTable()