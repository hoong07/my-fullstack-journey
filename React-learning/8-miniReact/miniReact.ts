type Props = Record<string , any>

type MyElement = { type: string | Function , 
                 props: Props
                }

const React = {
    createElement(type: any , props: Props | null , ...children: any[]) : MyElement {
        return {
            type,
            props: {
                ...props,
                // children: children.flat().map(child => typeof child === 'object' ? child : createText(child))

                children: children.map(child => {
                    if(typeof child === 'object') {
                        return child
                    }
                    else {
                        return React.createText(child)
                    }
                
                }),
            },
        }
    },
    createText: (text: string) => (
        {
            type: "TEXT_ELEMETN",
            props: {
                nodeValue: text,
                children: [],
            }
        }
    )
}


const vdom = React.createElement('div' , {id : 1} ,'hi', React.createElement('div' , null , 'leehoong') , React.createElement('span' , {className: '蔡徐坤'} , '鸡你太美'))
console.log(vdom , 111)
console.log(vdom.props.children)

