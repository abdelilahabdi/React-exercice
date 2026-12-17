import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductCatalog () {

    
  const [search , setSearch] = useState(""); 

 const products = [
{ id: 1, name: 'Laptop', price: 8000, category: 'Electronics' },
{ id: 2, name: 'Phone', price: 3500, category: 'Electronics' },
{ id: 3, name: 'Chair', price: 500, category: 'Furniture' },
{ id: 4, name: 'Desk', price: 1200, category: 'Furniture' },
{ id: 5, name: 'Headphones', price: 300, category: 'Electronics' },
{ id: 6, name: 'Notebook', price: 30, category: 'Office' },
];


//const filteredProducts = products.filter(product => product.price > 1000) ;
//const afficherProducts = products.filter(product => product.category === "Electronics");

const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(search.toLowerCase())
);
return (
    <div>
        <h1>Product Catalog</h1>

      {/*  {products.map(product => ( */}

      <input 
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            
            
            />

      { filteredProducts.map(product => (
            <ProductCard
             key={product.id}
             name={product.name}
             category={product.category}
             price={product.price}
            />
        ))}
    </div>

    
)

}
