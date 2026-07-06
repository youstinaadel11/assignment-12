import { createClient } from "redis"
import { env } from "../../config/env.service.js";

export const client = createClient({
  url: env.redisUrl
});

console.log(env.redisUrl);


export const redisconnection=async()=>{
    try{
  client.on("error", function(err) {
  throw err;
});
await client.connect()
console.log('redis connected');

}
    catch(error){
      console.log('redis connection error',error)

    }


}


// Disconnect after usage
//await client.disconnect();