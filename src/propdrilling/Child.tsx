import GrandChild from "./GrandChild"

type childProps = {
    calling:string;
}
function Child({calling}:childProps) {
  return (
    <>
    <GrandChild calling={calling}/>
    </>
  )
}

export default Child