const fs = require("fs");

const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Phishing Email Detection API",
            version: "1.0.0",
            description: "API documentation for the Phishing Email Detection System"
        },
        servers: [
            {
                url: "http://localhost:5000"
            }
        ]
    },
    apis: [
    path.join(__dirname, "src", "routes", "predictionRoutes.js")
]
    
};

const swaggerSpec = swaggerJsdoc({
    ...options,
    failOnErrors: true
});

// console.log("Swagger specification:", JSON.stringify(swaggerSpec, null, 2));

// console.log("Swagger scanning:", options.apis);
// console.log(
//     "Route files:",
//     fs.readdirSync(path.join(__dirname, "src", "routes"))
// );

module.exports = swaggerSpec;