export interface TreeNode {
    id: string | number ,
    name: string,
    children?: TreeNode[],
    selected: boolean,
}

export interface TreeNodeProps {
    data: TreeNode[],
    onChecked: (id: number | string , checkde: boolean) => void
}