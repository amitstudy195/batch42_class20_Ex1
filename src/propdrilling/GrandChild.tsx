import GrandGrandChild from "./GrandGrandChild";

type childProps = {
    calling:string;
}
function GrandChild({calling}:childProps) {
  return (
    <>
    <GrandGrandChild calling={calling}/>
    </>
  )
}

export default GrandChild