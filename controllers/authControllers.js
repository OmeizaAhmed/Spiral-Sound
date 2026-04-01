import validator from 'validator'
import bcrypt from 'bcryptjs';
import { getDBConnection } from '../db/db.js';
export async function registerUser(req, res) {
  let { name, email, username, password } = req.body;

  if(!name || !email || !username || !password){
    return res.status(400).json({error: 'All field required'})
    
  }

  name = name.trim()
  email = email.trim()
  username = username.trim()

  if(!/^[a-zA-Z0-9_-]{1,20}$/.test(username)){
    return res.status(400).json({error: 'Only numbers, alphabets, underscore and hypen allowed and it should not be more than 20'})
    
  }

  if(!validator.isEmail(email)){
    return res.status(400).json({error: 'Invalid Email'})
    
  }

  const db = await getDBConnection();
  const query = `INSERT INTO users(name, username, email, password) VALUES(?, ?, ?, ?)`
  const hashedPassword = await bcrypt.hash(password, 10)
  const params = [name, username, email, hashedPassword]

  try{

    const existing = await db.get(`SELECT * FROM users WHERE email=? OR username=?`, [email, username])
    
    if (existing){
      return res.status(409).json({error: "Username or Email already taken"})
    }
    const result = await db.run(query, params)
    req.session.userId = result.lastID
    return res.status(201).json({ message: "User Created"})


  } catch(error){
    
    console.error('Registration error:', err.message);
    res.status(500).json({ error: 'Registration failed. Please try again.' })
  } finally{
    db.close()
  }
}

export async function loginUser(req, res){
 let { username, password } = req.body;

  if( !username || !password){
    return res.status(400).json({error: 'All field required'})
    
  }

  username = username.trim()

  if(!/^[a-zA-Z0-9_-]{1,20}$/.test(username)){
    return res.status(400).json({error: 'Only numbers, alphabets, underscore and hypen allowed and it should not be more than 20'})
    
  }


  const db = await getDBConnection();
  const query = `SELECT * FROM users WHERE username = ?`
  const params = [username]

  try{
    const result = await db.get(query, params)
    if(!result) return res.status(400).json({ error: 'Invalid credentials'})

    const isCorrectPassword = await bcrypt.compare(password, result.password)

    if(!isCorrectPassword) return res.status(400).json({ error: 'Invalid credentials'})

    req.session.userId = result.id
    return res.status(201).json({ message: "Logged In"})


  } catch(error){
    
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Login failed. Please try again.' })
  } finally{
    db.close()
  }
}

export async function logoutUser(req, res){
  try {
    req.session.destroy(() => (res.json({message: "Logout succesfull"})))
    
  } catch (error) {
        
    console.error('Logout error:', err.message);
    res.status(500).json({ error: 'Logout failed. Please try again.' })
  }
}