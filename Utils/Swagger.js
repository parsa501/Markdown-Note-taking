import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Markdown Note-taking API",
      version: "1.0.0",
      description: "API documentation for the Markdown Note-taking application",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Note: {
          type: "object",
          required: ["title", "content", "userId"],
          properties: {
            _id: { type: "string", example: "64f1e2c2a1234567890abcd1" },
            title: { type: "string", example: "My first note" },
            content: { type: "string", example: "This is **markdown** content." },
            htmlContent: { type: "string", example: "<p>This is <strong>markdown</strong> content.</p>" },
            userId: { type: "string", example: "64f1e1bfa1234567890abcd0" },
            createdAt: { type: "string", example: "2025-01-01T12:00:00.000Z" },
            updatedAt: { type: "string", example: "2025-01-01T12:00:00.000Z" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [
    "./Routes/*.js", 
  ],
};

const swaggerDocs = swaggerJSDoc(options);
export default swaggerDocs;
