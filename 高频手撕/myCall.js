// 需求（myCall(context, ...args)）：

// 当 context 是 null 或 undefined 时，默认绑定到全局对象 globalThis（若传入基本类型如 123 / 'abc'，用 Object(context) 包成对象以便挂方法）；
// 把当前函数（即 this）临时挂到 context 上作为方法调用，并传入 ...args；
// 不污染原对象：临时属性名用 Symbol() 防止和原对象已有属性重名，调用完必须 delete 清理；
// 正确返回原函数的执行结果。
// 加分项：顺手把 myApply(context, args = []) 也一起写出来（只差参数接收方式不同）。

Function.prototype.myCall = function (context, ...args) {
  // 你的实现
  if(context === null || context === undefined) {
    context = globalThis;
  } else {
    context = Object(context);
  }
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

Function.prototype.myApply = function (context, args = []) {
  // 你的实现
  if(context === null) {
    context = typeof globalThis !== 'undefined' ? globalThis : window;
  }
  else {
    context = Object(context); 
  }
  const key = Symbol('fn');
  context[key] = this;
  const result = context[key](...args);
  return result;
};

function intro(role, city) {
  return `${this.name} - ${role} @ ${city}`;
}

const user = { name: 'leehoong', fn: '别把我覆盖了' };

// 测试 1：正常绑定 this + 多参数 + 返回值
console.log('测试 1:', intro.myCall(user, '前端实习', '北京'));
// 期望: leehoong - 前端实习 @ 北京

// 测试 2：不能覆盖原对象已有属性，且调用后不留临时属性
console.log('测试 2:', user.fn, Object.getOwnPropertySymbols(user).length);
// 期望: 别把我覆盖了 0

// 测试 3：context 为 null / undefined 时指向 globalThis
globalThis.name = '全局默认';
console.log('测试 3:', intro.myCall(null, '游客', '云端'));
// 期望: 全局默认 - 游客 @ 云端

// 测试 4：myApply 数组传参
console.log('测试 4:', intro.myApply(user, ['全栈实习', '广州']));
// 期望: leehoong - 全栈实习 @ 广州
