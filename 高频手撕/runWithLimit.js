//并发池限制器
const createTask = (ms, val) => () =>
  new Promise((resolve) => {
    console.log('开始:', val);                                                                                                                                                                            
    setTimeout(() => {
      console.log('完成:', val);                                                                                                                                                                          
      resolve(val);
    }, ms);
  });

const tasks = [
  createTask(400, 'A'),
  createTask(100, 'B'),
  createTask(300, 'C'),
  createTask(200, 'D'),
];

async function runWithLimit(tasks, limit) {
  // 你的实现
    const res = []
    let nextIndex = 0
    const worker = async () => {
        while (nextIndex < tasks.length) {
            const cur = nextIndex++
            res[cur] = await tasks[cur]()
        }
    }
    const workers = Array.from({length: Math.min(limit , tasks.length)} , () => worker())
    return await Promise.all(workers) && res
  }                

runWithLimit(tasks, 2).then((res) => console.log('最终结果:', res));  

// 期望大致节奏（最多同时跑 2 个）：                                                                                                                                                                      
// 0ms:   开始 A, 开始 B                                                                                                                                                                                  
// 100ms: 完成 B -> 立刻开始 C                                                                                                                                                                            
// 400ms: 完成 A -> 立刻开始 D；完成 C                                                                                                                                                                    
// 600ms: 完成 D                                                                                                                                                                                          
// 最终结果: ['A', 'B', 'C', 'D']  <-- 注意顺序仍是 A, B, C, D！