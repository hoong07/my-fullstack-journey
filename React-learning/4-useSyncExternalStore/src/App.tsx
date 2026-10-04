import { useHistory } from './Hooks/useHistory'
import { useStorage } from  './Hooks/useStorage'

function App() {
  const [val , setVal] = useStorage('data' , 0)
  const [url , push , replace] = useHistory()
  return (
    <>
      <h1>url:{url}</h1>
      <button onClick={() => push('/test1')}>跳转push</button>
      <button onClick={() => replace('/test2')}>跳转replace</button>


      <h3>{val}</h3>
      <button onClick={() => setVal(val + 1)}>设置val</button>
    </>
  )
}

export default App
