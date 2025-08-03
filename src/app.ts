import { Server } from "./presentacion/server";


// funcion auto invocada
(()=>{

    main();

})();


function main (){

    Server.start();
}