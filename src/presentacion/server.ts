import { chackservice } from "../domain/use-cases/check-service";
import { cronService } from "./cron/cron-service"



export class Server {
    
    
   public static  start() {
        
        console.log('inicializando server ... ')

        const url = 'http://localhost:3000'

       cronService.crearCron(
        '*/3 * * * * *',
        async() => { //esta es callback
         //   await new chackservice().execute('https://www.google.com/');
           await new chackservice(
            ()=>{
               console.log(`sevice ok :) ${url}`)
            },
            (error)=>{

               console.log(`error desde el calback ${error}`)

            }
           ).execute(url);
	    },);
    }
}