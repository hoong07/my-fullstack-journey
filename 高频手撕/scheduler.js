class Scheduler {
    constructor(limit = 2) {
        this.limit = limit;
        this.queue = [];
        this.index = 0;
    }
    add(task) {
        return new Promise((resolve, reject) => {
            this.index++
            const run = () => {
                Promise.resolve()
                    .then(() => task())
                    .then(resolve , reject)
                    .finally(() => {
                        this.index--;
                        if(this.queue.length > 0) {
                            const nextTask = this.queue.shift();
                            nextTask();
                        }
                        })
                    }
            if(this.index <= this.limit) {
                run();
            }
            else {
                this.queue.push(run)
            }
        });

            }
        }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const scheduler = new Scheduler(2);

const addTask = (time, order) => {
  scheduler.add(() => sleep(time)).then(() => console.log(order));
};

addTask(1000, '1');
addTask(500, '2');
addTask(300, '3');
addTask(400, '4');