const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API',
      version: '1.0.0',
      description: 'REST API with JWT Authentication and Role-Based Access Control',
      contact: { name: 'API Support', email: 'support@taskmanager.com' }
    },
    servers: [{ url: 'http://localhost:5000/api/v1', description: 'Development server' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      }
    },
    security: [{ bearerAuth: [] }],
    tags: [
      { name: 'Auth', description: 'Authentication endpoints' },
      { name: 'Tasks', description: 'Task management endpoints' }
    ]
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerOptions;