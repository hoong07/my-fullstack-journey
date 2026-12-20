class EventEmitter {
    constructor() {
        this.events = {}
    }
    on(event , fn) {
        if(!this.events[event]) {
            this.events[event] = []
        }
        this.events[event].push(fn)
    }
    emit(event , ...args) {
        const fns = this.events[event]
        if(!fns) return
        [...fns].forEach(callback => callback.call(this,...args))
    }
    off(event,fn) {
        this.events[event] = this.events[event].filter((func) => fn !== func && func.raw !== fn)
    }
    once(event , fn) {
        const wrapper = (...args) => {
            this.off(event , wrapper)
            fn.call(this , ...args)
        }
        wrapper.raw = fn
        this.on(event, wrapper)
    }
}

let manager = new EventEmitter()
const fn3 = (msg) => console.log(3 , msg)
const fn4 = (msg) => console.log(4 , msg)
manager.on('hoong',(msg) => console.log(1 , msg))
manager.on('hoong',(msg) => console.log(2 , msg))
manager.on('hoong', fn3)
manager.off('hoong',fn3)
manager.on('hoong',fn4)
manager.on('hoong',fn4)
manager.once('hoong' , fn4)


setTimeout(() => {
    manager.emit('hoong' , '这是一个事件')
},2000)

manager.emit('hoong' , '这是一个事件')

const bus = new EventEmitter();
const say = (msg) => console.log('收到:', msg);

bus.once('test', say);
bus.emit('test', '第1次'); // 应该打印：收到: 第1次
bus.emit('test', '第2次'); // 应该啥也不打印！

// 再测字节必考坑：触发前提前 off
bus.once('cancel', say);
bus.off('cancel', say);
bus.emit('cancel', '应该不触发'); // 应该啥也不打印！
