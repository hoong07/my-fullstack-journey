function myPromiseAll(promises) {
  // 你的实现
  return new Promise((resolve, reject) => {
    const res = [];
    let count = 0;
    if (promises.length === 0) {
      return resolve(res);
    }
    promises.forEach((item, index) => {
      Promise.resolve(item)
        .then((data) => {
          res[index] = data;
          count++;
          if (count === promises.length) {
            resolve(res);
          }
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
}

// 测试 1：乱序完成 + 混入普通值，结果顺序必须严格对应
const p1 = new Promise((resolve) => setTimeout(() => resolve("A"), 300));
const p2 = new Promise((resolve) => setTimeout(() => resolve("B"), 100));
const p3 = "C";

myPromiseAll([p1, p2, p3]).then((res) => {
  console.log("测试 1 结果:", res);
  // 期望: ['A', 'B', 'C']
});

// 测试 2：空数组边界
myPromiseAll([]).then((res) => {
  console.log("测试 2 空数组:", res);
  // 期望: []
});

// 测试 3：只要有一个失败，立刻 reject
const ok = new Promise((resolve) => setTimeout(() => resolve("OK"), 200));
const fail = new Promise((_, reject) => setTimeout(() => reject("挂了"), 50));

myPromiseAll([ok, fail]).catch((err) => {
  console.log("测试 3 捕获失败:", err);
  // 期望: 挂了
});
