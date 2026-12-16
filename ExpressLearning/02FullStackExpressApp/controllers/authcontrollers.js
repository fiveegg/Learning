import validator from 'validator'

export async function registerUser(req, res) {
  let { name, email, username, password } = req.body

  if (!name || !email || !username || !password) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  name = name.trim()
  email = email.trim()
  username = username.trim()

  if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {

      return res.status(400).json({ error: 'Username must be 1–20 characters, using letters, numbers, _ or -.' })
  }

  if (!validator.isEmail(email)) {

    return res.status(400).json({ error: 'Invalid email format' })
  }

  const existing = await db.get(
    `SELECT id FROM users WHERE email = ? OR username = ?`,
    [email, username]
  )

  if (existing) {
    return res.status(400).json({ error: 'Email or username already in use.' })
  }

  const result = await db.run(
    `INSERT into users (name, email, username, password)
    VALUES (?,?,?,?)`,
    [name, email, username, password]
  )

  res.statue(201).json({ message: 'User registered'})

  console.log('req.body: ', req.body)
  res.json({ ok: true })
}
