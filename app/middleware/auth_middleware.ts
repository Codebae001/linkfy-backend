import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Authentication middleware to protect routes
 * For now, this is a simple implementation - in production you'd use proper JWT tokens
 */
export default class AuthMiddleware {
  async handle({ request, response }: HttpContext, next: NextFn) {
    // Skip auth for public routes
    const publicRoutes = ['/auth/register', '/auth/login', '/'];
    const currentPath = request.url();
    
    if (publicRoutes.some(route => currentPath.includes(route))) {
      return next();
    }
    
    // For now, we'll allow all requests (no authentication required)
    // In a real app, you'd check for JWT tokens or session authentication here
    // const token = request.header('authorization');
    // if (!token) {
    //   return response.unauthorized({ message: 'Authentication required' });
    // }
    
    return next();
  }
} 