import Login from '../page/Login'
import Article  from '../page/Article'

import { createBrowserRouter } from 'react-router-dom'

const router = createBrowserRouter([
  {
    // 添加根路由
    path :'/',
    element: <div>首页</div>
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/article/:id/:name',
    element: <Article />
  }
])

export default router