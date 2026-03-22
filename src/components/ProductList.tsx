import ProductCard from "./ProductCard";
import "../styles/Product.css"

type Product ={
    id:number,
    image:string,
    description:string,
    price:number
}

function ProductList() {

    //multiple products
      const products: Product[] = [
        {
            id: 1, 
            image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/b/n/a/-original-imahj83qyjgtseys.jpeg?q=70",
            description: "TV",
            price: 27000
        },

        {
            id: 2, 
            image: "https://rukminim2.flixcart.com/image/312/312/xif0q/washing-machine-new/j/l/7/-original-imahe5kzmghxhyne.jpeg?q=70",
            description: "Washing machine",
            price: 64000
        },


        {
            id: 3, 
            image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/h/d/9/-original-imagtc2qzgnnuhxh.jpeg?q=70",
            description: "Iphone",
            price: 73000
        },

        {
            id: 4, 
            image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bulb/n/l/g/1-led40wbl-65kb22d-pk-1-orient-electric-original-imahhwz7vnuzanyw.jpeg?q=70",
            description: "Bulb",
            price: 100
        },


    ];

  return (
    <div className="product-container">
        <h2>Shopping Products</h2>

        <div className="product-grid">
            {products.map((item)=>(
                <ProductCard 
                image={item.image}
                description={item.description}
                price={item.price}
                />
            ))}
        </div>

    </div>
  )
}

export default ProductList