import Product from "./Product";

const ProductList = ({ products, setProducts }) => {
  console.log(products, setProducts);
  return (
    <div className="row">
      {products.map((product) => {
        console.log(product)
        return (
          <div key={product.id} className="col-3">
            <Product product = {product} products = {products} setProducts = {setProducts}/>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
