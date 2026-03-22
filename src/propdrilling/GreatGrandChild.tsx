
type childProps = {
    calling:string;
}
function GreatGrandChild({calling}:childProps) {
  return (
    <> Finally I am with you {calling}</>
  )
}

export default GreatGrandChild