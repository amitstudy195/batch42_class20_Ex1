import Child from "./Child"


function Parent() {

    const callingtograndgrandchild = "hello how are you"
  return (
    <>
    <Child calling ={callingtograndgrandchild}/>
    </>
  )
}

export default Parent