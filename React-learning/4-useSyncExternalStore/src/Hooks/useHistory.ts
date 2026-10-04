import { useSyncExternalStore } from "react";

export const useHistory = () => {
    const subscript = (callback: () => void) => {
        window.addEventListener('popstate' , callback)
        window.addEventListener('hashchange' , callback)
        return () => {
            removeEventListener('popstate' , callback)
            removeEventListener('hashchange' , callback)
        }
        //  popstate 只能监听浏览器前进后退按钮 pushstate replacestate无法被监听

    }

    const getSnapShot = () => {
        return window.location.href
    }

    const push = (url:string) => {
        window.history.pushState({} , '' , url)
        // 手动出发popstate
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    const replace = (url:string) => {
        window.history.replaceState({} , '' , url)
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    const url = useSyncExternalStore(subscript , getSnapShot)

    return [url , push , replace] as const //元组类型
}