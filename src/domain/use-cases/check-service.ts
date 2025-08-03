
interface casoUseCheckService {
    execute:( url:string ) => Promise<boolean>
}

type successChack = () => void
type errorChack = (erro:string)=> void

export class chackservice implements casoUseCheckService {


    // private readonly convierte la propiedad en privada  y que solo sse puede usar dentroo de la clase y no se puede cambiar despues de ser asignada 
    // dependencias en el construtor lo que le pasamos son las depencias 
    constructor (private readonly successChack:successChack, private readonly errorChack:errorChack){}

    public async execute(url:string):Promise<boolean>{

        try {

            const rep = await fetch(url)

            if(!rep.ok) throw new Error(`el service esta caido ${url}`)

            this.successChack();
            return true

        } catch (error) {

            this.errorChack(`${error}`)
            return false
        }
    }
}