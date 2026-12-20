const modules = {
    './fabel/user/index.js' : "用户首页模块",
    './fabel/user/profile.js' : "用户资料模块",
    './fabel/admin/index.js' : "管理员首页模块",
}

function moduleToObject(modules) {
    const result = {}
    for(const path in modules) {
        const ans = path.match(/[^\\/\\.]+/g).slice(0,-1)
        const component = modules[path]
        let current = result
        for(let i = 0 ; i < ans.length; i++) {
            const key = ans[i]
            current[key] = current[key] || {}
            if(i === ans.length - 1) {
                current[key] = component
            }
            current = current[key]
        }
    }
    return result
}

console.log('moduleObject' , moduleToObject(modules))