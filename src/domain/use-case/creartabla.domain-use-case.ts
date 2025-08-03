
export interface crearTablacasoUser{
    execute:(options: crearTablaOption) => string
}

export interface crearTablaOption{
    base:number;
    largo?:number;
}


export class crearTabla implements crearTablacasoUser {

    constructor(){} 

    execute({base, largo=10}:crearTablaOption){

        let resultado = '';

        for(let i = 1; i<= largo; i++){
        
            resultado += `${base} X ${i} = ${base * i} \n`
        }

        return resultado

    }

}