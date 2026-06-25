import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Quote Management API",
      version: "1.0.0",
      description: "API for managing and analyzing project quotes",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    paths: {
      "/quotes": {
        get: {
          summary: "Get all quotes",
          responses: {
            "200": {
              description: "List of quotes",
            },
          },
        },
        post: {
          summary: "Create a quote",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    customer: { type: "string" },
                    project: { type: "string" },
                    estimatedValue: { type: "number" }
                  }
                }
              }
            }
          },
          responses: {
            "201": {
              description: "Quote created"
            }
          }
        }
      },

      "/quotes/{id}": {
        get: {
          summary: "Get quote by ID",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Quote found"
            }
          }
        }
      },

      "/quotes/{id}/status": {
        patch: {
          summary: "Update quote status",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: {
                      type: "string"
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Status updated"
            }
          }
        }
      },

      "/quotes/{id}/analyze": {
        post: {
          summary: "Analyze quote",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "integer"
              }
            }
          ],
          responses: {
            "200": {
              description: "Analysis completed"
            }
          }
        }
      }
    }
  },
  apis: [],
};

export default swaggerJsdoc(options);