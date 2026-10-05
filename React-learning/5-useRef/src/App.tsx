import { useRef, useState } from 'react'
import './App.css'

function App() {
  let timer = useRef<null | NodeJS.Timeout>(null)
  const [number , setNumber] = useState(0)
  const start = () => {
      if (timer.current === null) {
        timer.current = setInterval(() => {
          setNumber(number => number + 1)
      }, 200);
    }
  }

  const end = () => {
    if (timer.current){
      clearInterval(timer.current)
      timer.current = null
    }
  }

  const [count , setcount] = useState(0)
  let num = useRef(0) // 只在浏览器第一次渲染 初始化
  const handleClick2 = () => {
    setcount(count + 1)
    num.current = count
  }

  const divRef = useRef<HTMLDivElement>(null)
  const handleClick = () => {
    console.log(divRef.current);
    divRef.current!.style.background = 'red'
    
  }
  return (
    <>
    <h2>定时器</h2>
    <div>{number}</div>
    <button onClick={start}>开始</button>
    <button onClick={end}>结束</button>


    <h2>数据存储</h2>
    <div>{count}:{num.current}</div>
    <button onClick={handleClick2}>add+</button>

    <h1>道德经</h1>
    <div ref={divRef}>道可道非常道</div>
    <button onClick={handleClick}>触发</button>
    </>
  )
}

export default App
