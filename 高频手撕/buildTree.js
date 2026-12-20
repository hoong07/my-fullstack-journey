function buildTree(paths) {
    const result = []
    for (const path of paths) {
        const parts = path.split('/')
        let current = result
        for (const part of parts) {
            let newListNode = current.find(node => node.key === part)
            if(!newListNode) {
                newListNode = {key: part , children: []}
                current.push(newListNode)
            }
            current = newListNode.children
        }
    }
    return result
}

const paths = [
    'a/b/c.js',
    'a/b/d.js',
    'a/e/f.js',
    'x/y/z.js'
]

const tree = buildTree(paths)
console.log('buildTree' ,JSON.stringify(tree))