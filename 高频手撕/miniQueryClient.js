class MiniQueryClient {
    constructor() {
        this.data = {}
    }

    fetchQuery(key, fetcher, staleTime = 0) {
        const k = typeof key === 'string' ? key : JSON.stringify(key)
        const entry = this.data[k]

        // 缓存命中（统一使用 updatedAt）
        if (entry?.updatedAt && Date.now() - entry.updatedAt < staleTime) {
            return Promise.resolve(entry.content)
        }

        // 已有请求在飞 => 复用请求（可选链防止首次 undefined 报错）
        if (entry?.inFlight) {
            return entry.inFlight
        }

        // 正常请求
        const promise = Promise.resolve()
            .then(() => fetcher())
            .then((res) => {
                // 直接保存原值，保留原有字段
                this.data[k] = {
                    ...this.data[k],
                    content: res,
                    updatedAt: Date.now(),
                }
                return res
            })
            .finally(() => {
                // 防空 + 归属校验
                if (this.data[k]?.inFlight === promise) {
                    this.data[k].inFlight = null
                }
            })

        this.data[k] = {
            content: entry?.content,
            updatedAt: entry?.updatedAt || 0,
            inFlight: promise,
        }

        return promise
    }
}