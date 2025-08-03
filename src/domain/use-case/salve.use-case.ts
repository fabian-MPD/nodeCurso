import * as fs from 'fs'

export interface saveClase {

    ejecutar:(opcions:ejecutartipo) => boolean
}

export interface ejecutartipo{

    
    texto          :string
    nameFile?      :string,
    nameAch?       :string,
    

}



export class salvaTabla implements saveClase {

    constructor (){

    }

    ejecutar ({
        texto, 
        nameFile ='outputs',
        nameAch ='tabla',}:ejecutartipo):boolean{

        try {

            console.log(nameAch,nameFile)
            
            fs.mkdirSync(nameFile,{recursive: true})
            fs.writeFileSync(`${nameFile}/${nameAch}.txt`,texto);
            console.log('se guardo el documento')
            return true
            
        } catch (error) {
            console.log(error) 
            return false          
        }
       
    }
}