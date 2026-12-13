// 需求：

// 接收 context 和预传参数 ...bindArgs，不立刻执行，返回一个新函数 boundFn；
// 普通调用 boundFn(...callArgs) 时，把前后两次参数拼在一起传入原函数，且 this 指向 context；
// 核心进阶坑（new 调用优先级高于 bind）：如果把返回的函数拿去 new boundFn(...)：
// 绑定的 context 必须失效，this 指向 new 出来的新实例（提示：判断 this instanceof boundFn）；
// 加分项：new 出来的实例还能访问原函数 prototype 上的方法（提示：用 Object.create 搭原型链，避免改 boundFn.prototype 污染原函数）。

Function.prototype.myBind = function (context, ...bindArgs) {
  // 你的实现
  const fn = this
  function boundFn(...callArgs) {
    const isNew = this instanceof boundFn 
    // return fn.apply(isNew ? this : context , [...bindArgs , ...callArgs])
    return fn.call(isNew ? this : context , ...bindArgs , ...callArgs)
  }
  if(fn.prototype) {
    boundFn.prototype = fn.prototype
  }
  return boundFn
};

// 测试 1：普通绑定 this + 分两次传参（柯里化）+ 返回值
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}
const boundGreet = greet.myBind({ name: 'leehoong' }, '你好');
console.log('测试 1:', boundGreet('！'));
// 期望: 你好, leehoong!

// 测试 2 & 3：作为构造函数被 new 调用时，忽略绑定的 context，且继承原函数原型方法
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.sayHi = function () {
  return `我是 ${this.name}，今年 ${this.age} 岁`;
};

const BoundPerson = Person.myBind({ name: '被忽略的上下文' }, 'leehoong');
const p = new BoundPerson(20);
console.log('测试 2:', p.name, p.age);
// 期望: leehoong 20
console.log('测试 3:', typeof p.sayHi === 'function' ? p.sayHi() : '原型丢失');
// 期望: 我是 leehoong，今年 20 岁
