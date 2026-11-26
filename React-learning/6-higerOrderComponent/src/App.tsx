import { useEffect } from "react"

// 1.鉴权
enum Role {
  Admin = 'admin',
  User = 'user',
}

const withAuthorization = (role: Role) => (Component:React.FC) => {
  const isAuthorized = (role:Role) => {
    return role == Role.Admin
  }

  return (props: any) => {
    if (isAuthorized(role)) {
      return <Component {...props} />
    }
    else {
      return <div>你没有权限</div>
    }
  }
}


const AdminPage = withAuthorization(Role.Admin)(() => {
  return <div>管理人员页面</div>
})

const UserPage = withAuthorization(Role.User)(() => {
  return <div>用户页面</div>
})



// 2.埋点推送
const trackService = {
  sendEvent: <T,> (trackType:string , data:T = null as T) => {
    const eventData = {
      timestamp : Date.now(),
      trackType,
      data,
      userAgent:navigator.userAgent, //用户代理
      url:window.location.href,//当前url
    }

    // 发送数据
    navigator.sendBeacon(
      'http:http://localhost:5173/',
      JSON.stringify(eventData)
    )
  }
}
// hoc包装
const withTrack = (Component: React.ComponentType<any> , trackType:string) => {
  return (props:any) => {
    useEffect(() => {
      // 发送数据
      trackService.sendEvent(`${trackType}-Mount`)
      return () => {
        trackService.sendEvent(`${trackType}-Unmount`)
      }
    },[])

    // 处理事件
    const trackEvent = (eventType:string , data:any) => {
      trackService.sendEvent(`${trackType}-${eventType}`,data)
    }

    return <Component {...props} trackEvent={trackEvent}/>
  }
}

const Button = ({ trackEvent }) => {
  // 点击事件
  const handleClick = (e:React.MouseEvent<HTMLButtonElement>) => {
    trackEvent(e.type , {
      name:e.type,
      type:e.type,
      clientX:e.clientX,
      clientY:e.clientY,
    })
  }

  return <button onClick={handleClick}>我是按钮</button>
}

// 使用高阶组件
const TrackButton = withTrack(Button , 'button')
// 使用组件

function App () {
  return (
    <div>
      <TrackButton />

      <div>
        <AdminPage />
        <UserPage />
      </div>
    </div>
  )
}

export default App
