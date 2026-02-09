import { useEffect, useState } from "react";
import "./App.css";
import productData from "./productData";
import ProductList from "./components/ProductList";
import NewProductForm from "./components/NewProductForm";

function App() {

  const [isShow, setIsShow] = useState(false);

  const [products, setProducts] = useState(
    localStorage.getItem("products")
      ? JSON.parse(localStorage.getItem("products"))
      : productData,
  );

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <div className="container mt-5">
      <h1 className="text-danger fw-bold">Tekrar Projesi</h1>
      <div className="row">
        <div className="col-3">
          <button onClick={()=> setIsShow(true)} className="btn btn-outline-primary">Göster</button>
          {isShow && (
            <NewProductForm isShow = {isShow} setIsShow = {setIsShow} products = {products} setProducts = {setProducts} />
          )}
        </div>
        <div className="col-9">
          {products.length !== 0 ? (
            <ProductList products={products} setProducts={setProducts} />
          ) : (
            <p className="text-secondary fw-bold text-center">
              Şuanda herhangi bir ürün yok!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
