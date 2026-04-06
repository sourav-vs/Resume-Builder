// import json server
const jsonServer=require('json-server')

// create server instance for running json file

const rBuilderServer=jsonServer.create()

// import db.json
const router=jsonServer.router('db.json')

// create middleware
const middleware=jsonServer.defaults()

// define port to run the app
const PORT=3000 || process.env.PORT

// use middleware
rBuilderServer.use(middleware)

// define routes for client request
rBuilderServer.use(router)

// run server for client rquest
rBuilderServer.listen(PORT,()=>{
    console.log("json server running");
    
})