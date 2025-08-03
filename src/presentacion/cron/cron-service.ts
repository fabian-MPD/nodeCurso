import { CronJob } from "cron"

type dataCron = string | Date;
type onTike = ()=> void; // esto va ser tipo callback 



export class cronService {

    static crearCron (dataCron: dataCron, onTike:onTike): CronJob {
        const job = new CronJob(dataCron,onTike);
        job.start();
        return job
    }
}


