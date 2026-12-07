// • 需求：                                                                                                                                                                                                    
//     1. 接收 fn 和冷却时间 interval（毫秒），返回一个新函数；                                                                                                                                                
//     2. 第一次触发立即执行，之后在 interval 毫秒内无论触发多少次都直接忽略，等冷却时间过了再允许下一次执行；                                                                                                 
//     3. 把参数 ...args 原样传给 fn，且作为对象方法调用时 this 指向不能丢。                                                                                                                                   
// • 小提示：外层闭包存一个 let lastTime = 0，内层每次触发用 Date.now() 对比 now - lastTime >= interval 就行（注意借鉴昨天防抖的教训：判断逻辑一定要写在 return function(...args) 里面！）。                   
// • 测试模板（直接粘去 Node / 控制台跑）：                                                                                                                                                                    

  function throttle(fn, interval) {
    // 你的实现
    let lastTime = 0
    return function(...args) {
     const now = Date.now()
     if(now - lastTime >= interval) {
      lastTime = now
      fn.apply(this,args)
     }
    }         
  }

  // 测试 1：每 100ms 触发一次，一共触发 7 次（约 0ms ~ 600ms），冷却 300ms                                                                                                                                 
  const user = {
    name: 'leehoong',                                                                        
    onScroll: throttle(function (count) {
      console.log(this.name, '触发滚动，第', count, '次调用');                                                                                                                                              
    }, 300),
  };

  let count = 1;
  const id = setInterval(() => {
    user.onScroll(count++);
    if (count > 7) clearInterval(id);
  }, 100);
  // 期望输出（大约只打印 2~3 次，而不是 7 次，且名字不丢）：                                                                                                                                               
  // leehoong 触发滚动，第 1 次调用                                                                                                                                                                             
  // leehoong 触发滚动，第 4 次调用                                                                                                                                                                             
  // leehoong 触发滚动，第 7 次调用 

  // 在服务端组件进行一次预获取可以降低客户端的设备压力 因为直接useQuery从客户端直接发送请求 而预获取之后客户端只需要进行hash比对预获取的结果 不同才需要去进行客户端的query 可以加快首屏数据加载速度 进行性能优化

  const MyThrottle = (fn, interval) => {
    let lastTime = 0;
    return function (...args) {
      if(Data.now() - lastTime >= interval) {
        lastTime = Data.now();
        fn.apply(this, args);
      }
    }
  }