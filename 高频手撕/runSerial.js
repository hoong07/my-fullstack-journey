//串行执行器
const createTask = (ms, val) => () =>
  new Promise((resolve) =>
    setTimeout(() => {
      console.log('完成:', val);
      resolve(val);
    }, ms)
  );

const tasks = [
  createTask(300, 'A'),
  createTask(100, 'B'),
  createTask(200, 'C'),
];

async function runSerial(tasks) {
  // 你的实现
  const ans = []
  for(let i = 0; i < tasks.length; i++) {
    const res = await tasks[i]()
    ans.push(res)
  }
  //console.log(ans);
  return ans
}

runSerial(tasks).then((res) => console.log('最终结果:', res));
// 期望输出顺序：
// 约 300ms 后 -> 完成: A
// 再 100ms 后 -> 完成: B
// 再 200ms 后 -> 完成: C
// 最终结果: ['A', 'B', 'C']