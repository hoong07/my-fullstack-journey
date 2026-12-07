// 需求：

// 接收数组 arr 和展开层数 depth（默认 1），返回一个新数组，不修改原数组；
// 只展开最多 depth 层嵌套数组；
// 传入 depth = Infinity 时，不管嵌套多少层都彻底拍平；
// 传入 depth <= 0 时，不展开嵌套，直接返回浅拷贝数组。

function myFlat(arr, depth = 1) {
  // 你的实现
  if (depth <= 0) {
    return [...arr]
  }
  const res = []
  for (const item of arr) {
    if (Array.isArray(item)) {
        res.push(...myFlat(item, depth - 1))
    } else {
      res.push(item)
    }
  }
  return res
}

const sample = [1, [2, [3, [4, 5]]], 6];

// 测试 1：默认拍平 1 层
console.log('depth=1:', JSON.stringify(myFlat(sample)));
// 期望: [1,2,[3,[4,5]],6]

// 测试 2：指定拍平 2 层
console.log('depth=2:', JSON.stringify(myFlat(sample, 2)));
// 期望: [1,2,3,[4,5],6]

// 测试 3：彻底拍平
console.log('depth=Infinity:', JSON.stringify(myFlat(sample, Infinity)));
// 期望: [1,2,3,4,5,6]

// 测试 4：depth = 0 不拍平
console.log('depth=0:', JSON.stringify(myFlat(sample, 0)));
// 期望: [1,[2,[3,[4,5]]],6]

/* 我是中国石油大学的软件工程专业的大二学生，主要技术栈包括但不限于next.js react html css javascript typeScript node.js vite/webpack等前端技术栈,熟练使用shadcn等第三方库并且能够进行二次封装和自定义开发
 在meetAI项目中我通过ai配合，实现了第三方依赖的迁移，并且平时有高频的ai agent的使用习惯，主要通过orca进行agent编排，openviki做长期记忆存储，不需要每次对话进行上下文的重复输入，能够自动召回需要的记忆。

 首先我会通过ai来读需求文档以及.agent文件来理解需求和项目的主要功能和模块，之后我会通过ai来定位需求的位置，然后通过ai来完成代码的编写和测试，最后review阶段进行一些边界的测试以及代码优化
 */