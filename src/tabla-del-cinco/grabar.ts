import * as fs from 'fs'


// const nombreArchivo = path.join(__dirname,'tabladeMultiplicar.txt')
// console.log(nombreArchivo)
const ruta = 'D:/cursos/Repasonode/04-multiplicacion/'
const carpeta = 'Archivos'



export const guardarTexto = (texto:string ) =>{



    fs.mkdirSync(carpeta,{recursive: true})
    fs.appendFileSync(`${ruta}/${carpeta}/TablaDeMultiplicar.txt`,texto);

    
} 