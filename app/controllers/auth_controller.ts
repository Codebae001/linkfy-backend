import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class AuthController {
  public async register({ request, response }: HttpContext) {
    const { username, email, password, bio } = request.only(['username', 'email', 'password', 'bio'])
    
    const hashedPassword = await hash.make(password)
    
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      bio: bio || '',
    })
    
    return response.created(user)
  }

  public async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    
    const user = await User.findBy('email', email)
    
    if (!user) {
      return response.unauthorized({ message: 'Invalid credentials' })
    }
    
    const isValidPassword = await hash.verify(user.password, password)
    
    if (!isValidPassword) {
      return response.unauthorized({ message: 'Invalid credentials' })
    }
    
    return response.ok({ message: 'Logged in successfully', user })
  }
}