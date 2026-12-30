const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    failOnErrors: true, // a typo in a comment throws at startup instead of silently hiding the API
    definition: {
        openapi: "3.0.3",
        info: {
            title: "node-as API",
            version: "1.0.0",
            description: "Call POST /login first. The browser stores the token cookie and sends it on the protected APIs."
        },

        // the container for definitions you want to reuse across APIs. It's a fixed keyword from the OpenAPI standard, so you can't rename it.
        components: {

            // It tells Swagger how your API knows who is logged in: through a cookie named token.
            // apiKey is just OpenAPI's category name. You don't need an actual API key; here the value is your JWT
            securitySchemes: {
                cookieAuth: { type: "apiKey", in: "cookie", name: "token" }
            },

            // schemas holds named descriptions of your data objects: which fields they have and what type each one is. 
            // Your swagger.js has two, User and ConnectionRequest.
            // You can ref this schema from yaml file
            schemas: {
                User: {
                    type: "object",
                    properties: {
                        _id: { type: "string" },
                        firstName: { type: "string" },
                        lastName: { type: "string" },
                        emailId: { type: "string", format: "email" },
                        age: { type: "integer", minimum: 18 },
                        gender: { type: "string", enum: ["male", "female"] },
                        photoUrl: { type: "string", format: "uri" },
                        about: { type: "string" },
                        skills: { type: "array", items: { type: "string" } },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" }
                    }
                },
                ConnectionRequest: {
                    type: "object",
                    properties: {
                        _id: { type: "string" },
                        fromUserId: { type: "string" },
                        toUserId: { type: "string" },
                        status: { type: "string", enum: ["ignore", "interested", "accepted", "rejected"] },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" }
                    }
                }
            }
        }
    },

    // absolute path, so it works from whichever folder you start node in
    apis: [path.join(__dirname, "../docs/*.yaml")]
};

module.exports = swaggerJsdoc(options);