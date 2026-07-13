export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "ITS CRUD Template API",
    version: "1.0.0",
    description: "API riutilizzabile per template CRUD con autenticazione JWT e ruoli."
  },
  servers: [
    {
      url: "/",
      description: "Current server"
    }
  ],
  tags: [
    { name: "Health" },
    { name: "Auth" },
    { name: "Admin" },
    { name: "Generic CRUD" }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      ApiResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
          data: { nullable: true },
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field: { type: "string" },
                message: { type: "string" }
              }
            }
          }
        }
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password", "role"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", format: "password" },
          role: { type: "string", enum: ["USER", "ADMIN"] }
        }
      },
      RegisterRequest: {
        type: "object",
        required: ["firstName", "lastName", "email", "password", "confirmPassword"],
        properties: {
          firstName: { type: "string" },
          lastName: { type: "string" },
          email: { type: "string", format: "email" },
          password: { type: "string", format: "password" },
          confirmPassword: { type: "string", format: "password" }
        }
      },
      User: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          firstName: { type: "string" },
          lastName: { type: "string" },
          email: { type: "string", format: "email" },
          role: { type: "string", enum: ["USER", "ADMIN"] },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" }
        }
      },
      GenericEntity: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          title: { type: "string" },
          description: { type: "string", nullable: true },
          status: { type: "string", enum: ["ACTIVE", "INACTIVE", "ARCHIVED"] },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" }
        }
      },
      GenericEntityInput: {
        type: "object",
        required: ["title"],
        properties: {
          title: { type: "string" },
          description: { type: "string", nullable: true },
          status: { type: "string", enum: ["ACTIVE", "INACTIVE", "ARCHIVED"] }
        }
      }
    }
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Check API status",
        responses: {
          "200": { description: "API is running" }
        }
      }
    },
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a normal user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterRequest" }
            }
          }
        },
        responses: {
          "201": { description: "Registration completed successfully" },
          "409": { description: "Email is already registered" }
        }
      }
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login as user or administrator",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" }
            }
          }
        },
        responses: {
          "200": { description: "Login completed successfully" },
          "401": { description: "Invalid credentials" },
          "403": { description: "Requested role does not match the account" }
        }
      }
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get authenticated user profile",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Authenticated user loaded successfully" },
          "401": { description: "Invalid or missing token" }
        }
      }
    },
    "/api/admin/overview": {
      get: {
        tags: ["Admin"],
        summary: "Get administration counters",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Administration overview loaded successfully" },
          "403": { description: "Admin role is required" }
        }
      }
    },
    "/api/admin/users": {
      get: {
        tags: ["Admin"],
        summary: "List normal users",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "search", in: "query", schema: { type: "string" } }
        ],
        responses: {
          "200": { description: "Users loaded successfully" },
          "403": { description: "Admin role is required" }
        }
      }
    },
    "/api/admin/admins": {
      get: {
        tags: ["Admin"],
        summary: "List administrators",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "search", in: "query", schema: { type: "string" } }
        ],
        responses: {
          "200": { description: "Administrators loaded successfully" },
          "403": { description: "Admin role is required" }
        }
      },
      post: {
        tags: ["Admin"],
        summary: "Create a new administrator",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterRequest" }
            }
          }
        },
        responses: {
          "201": { description: "Administrator created successfully" },
          "403": { description: "Admin role is required" },
          "409": { description: "Email is already registered" }
        }
      }
    },
    "/api/generic-entities": {
      get: {
        tags: ["Generic CRUD"],
        summary: "List generic records",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "search", in: "query", schema: { type: "string" } },
          {
            name: "status",
            in: "query",
            schema: { type: "string", enum: ["ACTIVE", "INACTIVE", "ARCHIVED"] }
          },
          {
            name: "sortBy",
            in: "query",
            schema: { type: "string", enum: ["title", "status", "createdAt", "updatedAt"] }
          },
          { name: "sortOrder", in: "query", schema: { type: "string", enum: ["asc", "desc"] } },
          { name: "startDate", in: "query", schema: { type: "string", format: "date" } },
          { name: "endDate", in: "query", schema: { type: "string", format: "date" } }
        ],
        responses: {
          "200": { description: "Generic records loaded successfully" }
        }
      },
      post: {
        tags: ["Generic CRUD"],
        summary: "Create a generic record",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GenericEntityInput" }
            }
          }
        },
        responses: {
          "201": { description: "Generic record created successfully" },
          "403": { description: "Admin role is required" }
        }
      }
    },
    "/api/generic-entities/{id}": {
      get: {
        tags: ["Generic CRUD"],
        summary: "Get a generic record by id",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }
        ],
        responses: {
          "200": { description: "Generic record loaded successfully" },
          "404": { description: "Generic record was not found" }
        }
      },
      put: {
        tags: ["Generic CRUD"],
        summary: "Update a generic record",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GenericEntityInput" }
            }
          }
        },
        responses: {
          "200": { description: "Generic record updated successfully" },
          "403": { description: "Admin role is required" },
          "404": { description: "Generic record was not found" }
        }
      },
      delete: {
        tags: ["Generic CRUD"],
        summary: "Delete a generic record",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }
        ],
        responses: {
          "200": { description: "Generic record deleted successfully" },
          "403": { description: "Admin role is required" },
          "404": { description: "Generic record was not found" }
        }
      }
    }
  }
} as const;
