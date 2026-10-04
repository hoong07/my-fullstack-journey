import { useSyncExternalStore } from "react";

export const useStorage = (key:string , initValue?: number) => {
    const subscript = (callback:() => void) => {
        const handle = (e :StorageEvent) => {
            console.log('触发订阅' , e)
            callback()
        }
        window.addEventListener('storage' , handle)
        return () => removeEventListener('storage' , handle)
    }

    const getSnapShot = () => {
        return localStorage.getItem(key) ? JSON.parse(localStorage.getItem(key)!) : initValue
    }

    const setStorage = (value: number) => {
        localStorage.setItem(key , JSON.stringify(value))
        window.dispatchEvent(new StorageEvent('storage'))
    }

    const res = useSyncExternalStore(subscript , getSnapShot)

    return [res , setStorage]
}