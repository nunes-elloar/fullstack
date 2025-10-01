export function errorHandle (error, request, response, next){
  console.log(error)


const statusCode = error.statusCode || 500
const mensage = error.mensage || "Internal server error"

response.status(statusCode).json({
  sucesso: false,
  statusCode,
  mensage
})

}
