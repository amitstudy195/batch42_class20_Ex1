//create the type
type StudentProps = {
    name:string,
    age:number,
    isActive:boolean 
}
// function Student(props:StudentProps) {
//   return (
//     <div>
//         <h2>Name: {props.name}</h2>
//         <h3>Age:{props.age}</h3>
//         <p>Status: {props.isActive ? "Active" :"in active"}</p>
//     </div>
//   )
// }

function Student({name, age, isActive}:StudentProps){
  return (
    <div>
        <h2>Name: {name}</h2>
        <h3>Age:{age}</h3>
        <p>Status: {isActive ? "Active" :"in active"}</p>
    </div>
  )
}

export default Student