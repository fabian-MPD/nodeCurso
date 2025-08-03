import { crearTabla } from "../domain/use-case/creartabla.domain-use-case.js"
import { salvaTabla } from "../domain/use-case/salve.use-case.js"

interface obsion {
    base:number,
    largo:number,
    nameFile:string,
    nameAch:string,
    render:boolean
}

export class servicios {
    
    static run({base,largo,render,nameFile,nameAch}:obsion){

        console.log('server running...')

        const tabla = new crearTabla().execute({base,largo,})

        const guardar = new salvaTabla().ejecutar({texto:tabla,nameFile,nameAch})

        if(render)console.log(tabla);

        (guardar)
            ?console.log('se guardo el la tabla')
            :console.error('no se guardo la tabla')

    }
}