import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';


export const yarg = yargs(hideBin(process.argv))

    .option('b',{

        alias: 'base',
        type: 'number',
        demandOption: true,

        describe: 'multiplicacion tabla'
    })
    .option('l',{

        alias: 'limite',
        type: 'number',
        default: 10,
        describe: 'multiplicacion tabla limite'
    })
    .option('s',{

        alias: 'shoew',
        type: 'boolean',
        default: false,
        describe: 'shoew multiplication tabla'
    })
    .option('a',{

        alias: 'nameArch',
        type: 'string',
        default: 'tabla',
        describe: 'nombre del archivo tabla'
    })
    .option('n',{

        alias: 'nameFile',
        type: 'string',
        default: 'FileName',
        describe: 'nombre del carpeata tabla'
    })
    .check((argv)=>{

        if( argv.b < 1) throw 'Error el numero debe ser mayor a 0 ';

        return true;

    })
    .parseSync()