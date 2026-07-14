export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Academy Aziendale API",
    version: "2.0.0",
    description: "API per gestione corsi formativi interni, assegnazioni e statistiche Academy."
  },
  servers: [{ url: "/", description: "Current server" }],
  tags: [
    { name: "Auth" },
    { name: "Academy" },
    { name: "Categories" },
    { name: "Courses" },
    { name: "Course Assignments" },
    { name: "Statistics" }
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
    },
    schemas: {
      LoginRequest: {
        type: "object",
        required: ["email", "password", "role"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", format: "password" },
          role: { type: "string", enum: ["DIPENDENTE", "REFERENTE_ACADEMY"] }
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
      CourseInput: {
        type: "object",
        required: ["title", "description", "categoryId", "durationHours"],
        properties: {
          title: { type: "string", example: "Sicurezza generale lavoratori" },
          description: { type: "string" },
          categoryId: { type: "string", format: "uuid" },
          durationHours: { type: "integer", minimum: 1 },
          mandatory: { type: "boolean" },
          active: { type: "boolean" }
        }
      },
      AssignmentInput: {
        type: "object",
        required: ["courseId", "employeeId", "dueDate"],
        properties: {
          courseId: { type: "string", format: "uuid" },
          employeeId: { type: "string", format: "uuid" },
          assignedAt: { type: "string", format: "date-time" },
          dueDate: { type: "string", format: "date-time" }
        }
      }
    }
  },
  paths: {
    "/api/auth/register": {
      post: { tags: ["Auth"], summary: "Registra un dipendente", responses: { "201": { description: "Creato" } } }
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login dipendente o referente Academy",
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } } } },
        responses: { "200": { description: "Token JWT generato" }, "403": { description: "Ruolo errato" } }
      }
    },
    "/api/auth/me": {
      get: { tags: ["Auth"], security: [{ bearerAuth: [] }], summary: "Utente autenticato", responses: { "200": { description: "Profilo" } } }
    },
    "/api/academy/employees": {
      get: { tags: ["Academy"], security: [{ bearerAuth: [] }], summary: "Elenco dipendenti", responses: { "200": { description: "Dipendenti" } } }
    },
    "/api/academy/referents": {
      get: { tags: ["Academy"], security: [{ bearerAuth: [] }], summary: "Elenco referenti Academy", responses: { "200": { description: "Referenti" } } },
      post: { tags: ["Academy"], security: [{ bearerAuth: [] }], summary: "Crea referente Academy", requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterRequest" } } } }, responses: { "201": { description: "Creato" } } }
    },
    "/api/categories": {
      get: { tags: ["Categories"], security: [{ bearerAuth: [] }], summary: "Categorie attive", responses: { "200": { description: "Categorie" } } }
    },
    "/api/courses": {
      get: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Catalogo corsi filtrabile", responses: { "200": { description: "Corsi" } } },
      post: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Crea corso", requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CourseInput" } } } }, responses: { "201": { description: "Creato" } } }
    },
    "/api/courses/{id}": {
      get: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Dettaglio corso", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }], responses: { "200": { description: "Corso" } } },
      put: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Modifica corso", responses: { "200": { description: "Aggiornato" } } },
      delete: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Elimina corso se non assegnato", responses: { "200": { description: "Eliminato" }, "409": { description: "Disattivare se assegnato" } } }
    },
    "/api/courses/{id}/activate": {
      put: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Attiva corso", responses: { "200": { description: "Attivato" } } }
    },
    "/api/courses/{id}/deactivate": {
      put: { tags: ["Courses"], security: [{ bearerAuth: [] }], summary: "Disattiva corso", responses: { "200": { description: "Disattivato" } } }
    },
    "/api/course-assignments": {
      get: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Elenco assegnazioni filtrabile", responses: { "200": { description: "Assegnazioni" } } },
      post: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Crea assegnazione", requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/AssignmentInput" } } } }, responses: { "201": { description: "Creata" } } }
    },
    "/api/course-assignments/{id}": {
      get: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Dettaglio assegnazione", responses: { "200": { description: "Assegnazione" } } },
      put: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Modifica assegnazione", responses: { "200": { description: "Aggiornata" } } },
      delete: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Annullamento logico", responses: { "200": { description: "Annullata" } } }
    },
    "/api/course-assignments/{id}/complete": {
      put: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Completa assegnazione propria", responses: { "200": { description: "Completata" } } }
    },
    "/api/course-assignments/{id}/cancel": {
      put: { tags: ["Course Assignments"], security: [{ bearerAuth: [] }], summary: "Annulla assegnazione", responses: { "200": { description: "Annullata" } } }
    },
    "/api/statistics/academy": {
      get: { tags: ["Statistics"], security: [{ bearerAuth: [] }], summary: "Statistiche per mese e categoria con riepilogo", responses: { "200": { description: "Statistiche" } } }
    }
  }
} as const;
