// • 需求：                                                                                                                                                                                                    
//       1. 拷贝原始类型（number / string / boolean / undefined / null 等）直接原样返回；                                                                                                                        
//       2. 拷贝普通对象和数组（含多层嵌套），修改拷贝后的对象/数组不能影响原对象；                                                                                                                              
//       3. 进阶加分项：如果对象存在循环引用（比如 obj.self = obj），不能栈溢出死循环（提示：用 new WeakMap() 记录已经拷贝过的对象映射 oldObj -> newObj）。                                                      
//   • 测试模板（直接粘去 Node / 控制台跑）：                                                                                                                                                                    
  
    function deepClone(target, map = new WeakMap()) {
      // 你的实现                                                                                                                 
      if(typeof target !== 'object' || target === null) {
        return target
      }
      else{
        if (map.has(target)) return map.get(target)

        const newOne = Array.isArray(target) ? [] : {}
        map.set(target,newOne)
    
        for(const key of Object.keys(target)) {
            newOne[key] = deepClone(target[key],map)
        }
        return newOne
      }                                                                  
    }
  
    // 测试 1：嵌套对象 + 数组 + null                                                                                                                                                                         
    const origin = {
      name: 'leehoong',                                                                                                                                                                                           
      empty: null,
      skills: ['React', { name: 'Next.js', level: 2 }],
    };
    const copy = deepClone(origin);
    copy.skills[1].level = 99;
    console.log('原对象应仍为 2:', origin.skills[1].level); // 期望 2                                                                                                                                         
    console.log('empty 应为 null:', copy.empty);             // 期望 null                                                                                                                                     
  
    // 测试 2（进阶）：循环引用不爆栈                                                                                                                                                                         
    const a = { name: 'loop' };
    a.self = a;
    const aCopy = deepClone(a);
    console.log('循环引用拷贝成功:', aCopy !== a && aCopy.self === aCopy); // 期望 true  

    // 使用 nuqs同步到查询参数相比于频繁修改state的好处是可以减少客户端的渲染次数 也可以让用户在刷新页面的时候保持当前的状态 进行性能优化
    //相关性就是放到查询参数里面，只有去查询的那一刻 点击触发他 他才会去服务端进行预获取 流式带回来相对应的page页面数据 再进行水和渲染