import Product from "../Product/Product"

export default function Content({products}){
    return(
        <div className="content">
            <h1>New Arrivals</h1>
            <div className="products">
            {products.map((pro)=>(
                <Product key={pro.id} image={pro.image} title={pro.title} price={pro.price}/>
            ))}
            </div>
        </div>
    )
}