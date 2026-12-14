// 需求（4 步拆解）：

// 创建一个新空对象 obj，并把它的原型链连到 Constructor.prototype（提示：用昨天刚用过的 Object.create(...) 一行搞定）；
// 把 Constructor 里的 this 指向 obj，传入 ...args 执行，拿到返回值 result；
// 高频暗坑（面试官必查！）：如果构造函数显式 return 了一个对象或函数（注意：null 不算对象！），myNew 最终返回 result；否则（返回数字/字符串/null/没写 return）返回 obj

function myNew(Constructor, ...args) {
  // 你的实现
  const obj = Object.create(Constructor.prototype)
  
  const res = Constructor.call(obj , ...args)
  const isObject = res !== null && (typeof res === 'object' || typeof res === 'function')
  return isObject ? res : obj
}

// 测试 1：正常挂载属性 + 继承原型方法
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.sayHi = function () {
  return `你好，我是 ${this.name}`;
};
const p1 = myNew(Person, '李鸿', 20);
console.log('测试 1:', p1.name, p1.age, p1.sayHi());
// 期望: 李鸿 20 你好，我是 李鸿

// 测试 2：构造函数返回基本类型 → 忽略，仍返回新对象
function ReturnPrimitive(name) {
  this.name = name;
  return '我是字符串，应该被忽略';
}
const p2 = myNew(ReturnPrimitive, '张三');
console.log('测试 2:', p2.name);
// 期望: 张三

// 测试 3：构造函数显式返回对象 → 返回该对象
function ReturnObj() {
  this.name = '被覆盖';
  return { custom: true };
}
const p3 = myNew(ReturnObj);
console.log('测试 3:', p3);
// 期望: { custom: true }

// 测试 4：构造函数返回 null（typeof null === 'object' 经典陷阱！）→ 仍返回新对象
function ReturnNull(name) {
  this.name = name;
  return null;
}
const p4 = myNew(ReturnNull, '没被null坑到');
console.log('测试 4:', p4.name);
// 期望: 没被null坑到


// 零、1 分钟热身快抽（各 1 句话，不翻记录直接回）
// 手写 myPromiseAll 时，为什么不能用 res.length === promises.length 判断全部完成？
// Antd 的主题算法函数直接存进 localStorage，刷新后为什么会丢失？

// “我看你这个后台项目里用 Vite 的 import.meta.glob 做了约定式路由自动加载，并配了 ProtectedRoute 路由守卫。你给我讲讲：这套机制是怎么把散落在各业务模块里的 .router.tsx 自动装配成路由表和侧边栏菜单的？另外，光靠前端 ProtectedRoute 拦登录和权限够安全吗？如果上真实生产环境你会怎么补全？”

// 今天表达 2 条硬指标（巩固昨天的好手感！）：
// 开口先报数（例如：“我分三部分说：第一自动扫描装配……第二菜单同源……第三前后端安全边界……”），注意别漏答后半问；
// 结尾精准抛球：保持昨天的抛球动作，并严格执行新心法——只抛你自己真正吃透的球（比如 Dashboard 主题持久化、MeetAI 两层鉴权、服务端流式预取等）！

function myPromiseAll(promises) {
  return new Promise((resolve , reject) => {
    const res = []
    let count = 0
    if(promises.length === 0) return resolve(res)
    promises.forEach((promise , index) => {
      Promise.resolve(promise)
        .then(data => {
          res[index] = data
          count ++
          if(count >= promises.length) return resolve(res)
        })
        .catch(error => {
          reject(error)
        })
    })
  })
}
/* 
因为数组length依靠的是最后一个下标+1的长度，所以如果后面有一个任务率先完成，可能就直接返回了
因为算法函数存进去的是地址，如果刷新，页面重新加载，创建的相对应的函数也是新地址，所以直接丢失了原函数

首先我的路由和文件名是一一对应的，所以vite原生的import.meta.global的时候读取对应的文件的时候，组件可以和路由router.tsx里面的路由配置一一对应。
然后根据我们的路由名字，可以在对应的面包屑也就是index页面传入我们的路由数据，所以可以按需求生成侧边栏，然后根据我们所处的路由，可以读取对应的路径来渲染我们的面包屑内容
最后关于这个前端路由守卫光前端肯定是不能的，因为前端只能阻止恶意访问被我们守护住的页面，但是用户依然可以恶意发出一些请求，为了防止xss前端会尽可能通过httponly防止窃取，但是后端也需要堆接口作出一些限制，所以生产环境我认为最安全的情况要么就是通过nextjs让前端路由可以直接通过服务端渲染在服务端进行路由守卫，这样就可以在前端工程师的职能下可以去访问对应的数据库划分权限边界，要么前端和后端协调，确认请求的方案和规划，前端也可以尽可能减少请求次数，这样一方面可以提高前端性能，还可以防止请求接口被滥用
需要我具体聊一聊前端性能优化吗？（感觉很不自然啊，虽然我昨天刚复习了前端性能优化）
*/