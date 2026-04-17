// Requires
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// App init
const app = express();

// Middleware
app.use(express.json());

// Swagger setup
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My First API',
      version: '1.0.0',
      description: 'Simple API documentation',
    },
  },
  apis: ['./src/app.js', './src/routes/user.routes.js'], // where your routes are
};

const swaggerSpec = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// Routes
const userRouter = require('./routes/user.routes');
app.use('/api', userRouter);

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});