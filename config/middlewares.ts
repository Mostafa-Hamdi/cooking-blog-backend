// ./config/middleware.js

module.exports = [
  {
    name: "strapi::logger",
  },
  {
    name: "strapi::errors",
  },
  {
    name: "strapi::security",
  },
  {
    name: "strapi::cors",
    config: {
      enabled: true,
      origin: ["http://localhost:3000"], // Allow your React frontend to make requests
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"], // Allow necessary methods
      allowedHeaders: [
        "Content-Type",
        "Authorization", // Make sure Authorization is in allowedHeaders
        "Accept",
        "X-Custom-Header",
      ],
      credentials: true,
      exposedHeaders: ["Authorization"], // Expose Authorization header if needed
    },
  },
  {
    name: "strapi::body",
  },
  {
    name: "strapi::session",
  },
  {
    name: "strapi::favicon",
  },
  {
    name: "strapi::public",
  },
  {
    name: "strapi::query",
  },
  {
    name: "strapi::poweredBy",
  },
];
