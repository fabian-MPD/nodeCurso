import { guardarTexto } from "./grabar.js";




export const tablaMultiplicar = (numero:number, largo:number, mostrar:boolean) =>{


    let imprimir:string ='';
    let resultado:string ='';
    let encabezado = `=================================\n  tabla del ${numero}  \n=================================\n`

    

    for(let i = 1; i<= largo; i++){
        
        resultado += `${numero} X ${i} = ${numero * i} \n`
    }

    imprimir = `${encabezado}${resultado}`

    if(mostrar){
        
        console.log(imprimir)
    }
    
    return imprimir

}