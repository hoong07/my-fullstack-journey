/*
    需求：                                                                                      
    1. 接收一个目标函数 fn 和延迟时间 delay（毫秒），返回一个新函数；                                                                                                                                       
    2. 在 delay 毫秒内重复调用这个新函数时，清掉上一次还没触发的定时器、重新开始倒计时；                                                                                                                    
    3. 只有最后一次调用停下来满 delay 毫秒后，才真正执行 fn，并且要把调用时传进去的参数原样传给 fn；                                                                                                        
    4. 小加分项：如果作为对象的方法调用（比如 obj.search('react')），fn 里面的 this 不能丢（仍指向 obj）。             */

function debounce(fn, delay) {
  // 你的实现
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 测试 1：连续快速触发，只应执行最后一次，且参数不能丢
const onSearch = debounce((keyword, page) => {
  console.log("真正发起搜索:", keyword, "第", page, "页");
}, 300);

onSearch("r", 1);
onSearch("re", 1);
onSearch("react", 1);
// 期望：300ms 后只打印一次 -> 真正发起搜索: react 第 1 页

// 测试 2（进阶）：检验 this 指向有没有丢
const user = {
  name: "leehoong",
  sayHi: debounce(function (msg) {
    console.log(this.name, "说:", msg);
  }, 300),
};
user.sayHi("第一次");
user.sayHi("你好");
// 期望：300ms 后只打印一次 -> leehoong 说: 你好

const myDebounce = (fn, delay) => {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  }
}



const endVersionDebounce = (fn , delay) => {
  let timer = null 
  const debounce = function(...args) {
    timer && clearTimeout(timer)
    timer = setTimeout(() => {fn.apply(this, args)},delay)
  }
  debounce.cancel = () => {
    clearTimeout(timer)
    timer = null
  }
  return debounce
}