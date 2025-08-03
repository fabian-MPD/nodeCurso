
import { guardarTexto } from "./tabla-del-cinco/grabar.js";
import { tablaMultiplicar } from "./tabla-del-cinco/tabla-multiplicar.js"
import 'ts-node/register/transpile-only';
import { yarg } from "./public/plugin/yargs.plugin.js";
import { servicios } from "./presentacion/server-app.js";


// console.log(process.argv)



// funcion anonima auto imbocada 
(async()=>{
    main();
})();


async function main() {

    const {b:base,l:largo, s:render, n:nameFile, a:nameAch} = yarg

  servicios.run({base,largo,render,nameFile,nameAch})
    

}

// "node --loader ts-node/esm --experimental-specifier-resolution=node src/app.ts -b 10",