import React, {useState} from 'react'
import './styles.css'
import type { TreeNode , TreeNodeProps } from './type'

const Tree: React.FC <TreeNodeProps> = ({data , onChecked}) => {
    return <div>
        {
            data.map(item => {
                return <div key={item.id}>
                    <div>
                        <span><input type="checkbox" 
                        checked={item.selected}
                        onChange={(e) => onChecked?.(item.id , e.target.checked)}/>
                        </span>
                        <span>{item.name}</span>
                        <div className='tree-node'>
                            {
                                item.children && <Tree data={item.children} onChecked={onChecked} />
                            }
                        </div>
                    </div>
                </div>
            })
        }
    </div>
}


export default Tree