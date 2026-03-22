import GreatGrandChild from "./GreatGrandChild";

type childProps = {
    calling:string;
}
function GrandGrandChild({calling}:childProps) {
  return (
    <>
    <GreatGrandChild calling ={calling}/>
    </>
  )
}

export default GrandGrandChild