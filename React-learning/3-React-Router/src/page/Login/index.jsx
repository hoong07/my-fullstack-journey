import { Link , useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()

    return (
        <div>
            登录页面
            {/* 声明式写法 */}
            <Link to='/article'>跳转到文章页</Link>
            {/* 命令式写法 */}
            <button onClick={() => navigate('/article')}>跳转到文章页</button>

            <button onClick={() => navigate('/article?id=10086&name=hong')}>useSearchParams传参</button>

            <button onClick={() => navigate('/article/1001/hong')}>params传参</button>
        </div>
    )
}

export default Login