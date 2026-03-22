//props types
 type ProductProps ={
    image:string,
    description:string,
    price:number
}

function ProductCard({image, description, price}:ProductProps) {
   
  return (
    <div className="card">
        <img src={image}/>
        <h3>{description}</h3>
        <p>Rs:{price}</p>
        <button>Add to cart</button>
    </div>
  )
}

export default ProductCard