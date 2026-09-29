import { createSlice } from "@reduxjs/toolkit"

const counterStore = createSlice({
    name: "counter",
    // 初始化state
    initialState: {
        count: 0,
    },
    //修改数据的方法 同步方法 支持直接修改
    reducers: {
        increment(state) {
            state.count++
        },
        decrement(state) {
            state.count--
        },
        addToNum(state , action) {
            // action 传入的参数 默认在action 的 payload
            state.count = action.payload
        }
    }
})

// 解构 actionCreater 函数
const {increment , decrement , addToNum} = counterStore.actions
// 获取 reducer
const reducer = counterStore.reducer

// 按需 导出 actionCreator
export {increment , decrement , addToNum}
// 默认 导出 reducer    \^_^/
export default reducer