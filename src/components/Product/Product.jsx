export default function Product({image,title,price}){
    return(
        <div className="product">
            <img src={image} alt="product" />
            <div className="info">
                <p className="title">{title}</p>
                <p className="price">{price}</p>
            </div>
        </div>
    )
}