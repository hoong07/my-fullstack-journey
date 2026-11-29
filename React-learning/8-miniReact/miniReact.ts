type Props = Record<string , any>

type MyElement = { type: string | Function , 
                 props: Props & { children: MyElement[] }
                }

const React = {
    createElement(type: string | ((props: Props) => MyElement) 
                , props: Props | null 
                , ...children: any[]) : MyElement {
        return {
            type,
            props: {
                ...(props ?? {}),
                children: children
                        .flat()
                        .filter((c) => c !== null && c !== undefined && typeof c !== "boolean")
                        .map((child) => typeof child === 'object'
                            ? child 
                            : React.createText(child))

                // children: children.map(child => {
                //     if(typeof child === 'object') {
                //         return child
                //     }
                //     else {
                //         return React.createText(child)
                //     }
                // }),
            },
        }
    },
    createText: (text: string) => (
        {
            type: "TEXT_ELEMENTN",
            props: {
                nodeValue: text,
                children: [],
            }
        }
    )
}


const vdom = React.createElement('div' , {id : 1} ,'hi', React.createElement('div' , null , 'leehoong') , React.createElement('span' , {className: '蔡徐坤'} , '鸡你太美'))
console.log(vdom , 111)

