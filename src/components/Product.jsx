import Counter from "./Counter";
import ProductInfo from "./ProductInfo";

const Product = ({product, products, setProducts}) => {
  let {id,name,url,price,yeniSezon} = product;

  const deleteHandler = () => {
    setProducts(products.filter(item => item.id !== id))
  }
  
  return (
    <div className="card mb-4">
        <img height={"200px"} className="card-img-top" src={url} alt="" />
        <span className="yeni-sezon">{yeniSezon}</span>
        <ProductInfo>
          <div className="card-body text-center">
              <h5 className="card-title text-secondary fw-bold">{name}</h5>
              <p className="card-text text-secondary fw-bold">{price}₺</p>
              <Counter/>
              <a onClick={deleteHandler} href="#" className="btn btn-secondary d-block">Sil</a>
          </div>
        </ProductInfo>
    </div>
  )
}

export default Product;
