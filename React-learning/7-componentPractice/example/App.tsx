import {Tree , type TreeNode} from "../packages"
import { useState } from "react"

export default function App() {
    const data:TreeNode[] = [
        {
            id: 1,
            name:"parent1",
            children:[
                {
                    id:2 , 
                    name:"child1",
                    children:[],
                    selected:true,
                },
                {
                    id: 3,
                    name: "child2",
                    children:[
                        {
                            id:4,
                            name: "grandchild1",
                            children:[],
                            selected:true,
                        }
                    ],
                    selected :true,
                },
            ],
            selected:true,
        },
        {
            id:5 ,
            name: "parent2",
            children:[
                {
                    id: 6,
                    name:"child3",
                    children:[
                        {
                            id:7,
                            name:"grandchild2",
                            children:[],
                            selected:true,
                        },
                    ],
                    selected: true,
                }
            ],
            selected:true,
        }
    ] 

    const [treeData , setTreeData] = useState(data) //包装data 唯一顶层状态

    
    const setAll = (node:TreeNode , checked:boolean):TreeNode => ({
        ...node,
        selected: checked,
        children: node.children?.map(it => setAll(it , checked)) ?? []
    })

    const update = (nodes: TreeNode[] , id: number | string , checked:boolean):TreeNode[] => nodes.map(node => {
            if (node.id === id) {
                return setAll(node , checked)
            }
            if (!node.children || node.children.length === 0) return node
            const children = update(node.children , id , checked)
            return {
                ...node,
                children,
                selected: children.every(c => c.selected)
            }
        })

    const handleChecked = (id:number | string , checked:boolean) => {
        setTreeData(prev => update(prev , id , checked))
    }

    return <Tree data={treeData} onChecked={handleChecked} />
}