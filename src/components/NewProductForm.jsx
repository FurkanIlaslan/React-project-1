import { useState } from "react";

const NewProductForm = ({products, setProducts, isShow, setIsShow}) => {
    const [name, setName] = useState("");
    const [url, setUrl] = useState("");
    const [price, setPrice] = useState("");

    const isThereInput = name && url && price;

    const nameChangeHandler = (e) => {
        setName(e.target.value)
    }

    const urlChangeHandler = (e) => {
        setUrl(e.target.value)
    }

    const priceChangeHandler = (e) => {
        setPrice(e.target.value)
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        const newProduct = {
            id: products.length + 1,
            name: name,
            url: url,
            price: price,
            yeniSezon : "Yeni Sezon"
        };
        setProducts([...products, newProduct]);

        alert("Ürün başarıyla eklendi");

        setName("");
        setUrl("");
        setPrice("");
    }

  return (  
    <form onSubmit={handleSubmit} className="p-2 mt-4 border border-1 rounded-3">
        <h5 className="text-center fw-bold text-danger text-decoration-underline">Yeni Ürün Ekle</h5>

        <label htmlFor="name">İsim:</label>
        <input onChange={nameChangeHandler} value={name} type="text" placeholder="İsim..." className="form-control shadow-none mb-3"/>

        <label htmlFor="image">Resim Url:</label>
        <input value={url} onChange={urlChangeHandler} type="text" placeholder="Url..." className="form-control shadow-none mb-3"/>

        <label htmlFor="price">Fiyat:</label>
        <input value={price} onChange={priceChangeHandler} type="text" placeholder="Fiyat..." className="form-control shadow-none mb-3"/>

        <button disabled={!isThereInput} className="btn btn-primary d-block w-100 mb-2">Ekle</button>
        <button onClick={()=> setIsShow(false)} className="btn btn-danger d-block w-100">Vazgeç</button>
    </form>
  )
}

export default NewProductForm;
