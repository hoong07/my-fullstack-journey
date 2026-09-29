                            /*-------------------- */
                        // 6.Redux 使用
  import { useDispatch , useSelector } from "react-redux"     
  //导入 actions对象
  import { increment , decrement ,addToNum} from "./store/modules/counterStore"  
  import { useEffect } from "react"
  import { fetchChannelList } from "./store/modules/channelStore"
  function App () {
    const { count } = useSelector(state => state.counter) //获得store中的数据
    const { channelList } = useSelector(state => state.channel)
    const dispatch = useDispatch()
    // 使用useEffect 出发异步请求
    useEffect(() => {
      dispatch(fetchChannelList())
    },[dispatch])
    return (
      <div>

        <div>
          <ul>
            { channelList.map(item => <li key = {item.id}>{item.name}</li>)}
          </ul>
        </div>
        {/* -------------------------------------------*/}
        <div>
        {/* actions 生成的指令参数 传给dispatch 让reducer知道接下来的逻辑操作 */}
        <button onClick={() => dispatch(increment())}>+1</button>
        {count}
        <button onClick={() => dispatch(decrement())}>-1</button>
        {/* action 传参 */}
        <button onClick={() => dispatch(addToNum(10))}>add to 10</button>
        <button onClick={() => dispatch(addToNum(20))}>add to 20</button>
        </div>
      </div>
    )
  }

export default App
