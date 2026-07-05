import pg from "pg"

import env from "dotenv"
env.config();

const requireEnvVars =  [
    "PG_USER", "PG_HOST", "PG_DATABASE", "PG_PORT","PG_PASSWORD"

]

requireEnvVars.forEach((varName)=>{
    if(!process.env[varName]){
        console.log(`misssing req env variable: ${varName}`);
         process.exit(1)
    }
});

const db = new pg.Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
})

db.connect().then(()=>console.log("DATABASE is connected")).catch((err)=>{
  console.log("connection denied",  err);
});

