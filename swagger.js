import swaggerJSDoc from "swagger-jsdoc";


const options = {
    definition: {
        openapi: "3.0.0",

        info:{
            title: "API em NODEJS cpm express",
            // versao da api
            version: "1.0.0",
            //pequena descrição
            describe: "Documentação de API com SWAGGER"
        },

        servers: [
            {
                // URL base da api
                url: "http://localhost:5000"
            }
        ]
    },

    //apis define em quais arquivos o SWAGGER deve procurar
    // os comentarios com @swagger
    apis:["./server.js", "./routes/usuarios.js"]
};

const swaggerSpec = swaggerJSDoc(options);
//exporta a documentação
// para que ela possa ser usada em outro arquivo como no server.js
export default swaggerSpec;