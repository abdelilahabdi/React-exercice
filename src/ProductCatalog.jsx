import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductCatalog () {

    
  const [search , setSearch] = useState(""); 
  const [category , setCategory] = useState("All");
  const [sort , setSort] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice , setMaxPrice] = useState("");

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

const filteredProducts = products.filter(product =>  {
   const matchSearch = product.name.toLowerCase().includes(search.toLowerCase()) ;


   const matchCategory = category === "All" || product.category === category;


   const matchMinPrice = minPrice === "" || product.price >= Number(minPrice);

   const matchMaxPrice = maxPrice === "" || product.price <= Number(maxPrice);


   return matchSearch && matchCategory  && matchMinPrice && matchMaxPrice;


//    const matchSearch = true;
//    const matchCategory = false;

//   return matchSearch && matchCategory;   // false alors filter maghadich t7tafed bihom
});


const sortedProducts = [...filteredProducts];

if(sort === "asc") {
    sortedProducts.sort((a,b) => a.price - b.price);
} else if (sort === "desc") {
    sortedProducts.sort((a,b) => b.price - a.price);
}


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


            <input type="number"
            placeholder="prix minimum"
            min={0}
            value={minPrice}
            onChange={e => setMinPrice (e.target.value)} 
            />


            <input type="number"
            placeholder="prix maximum"
            min={0}
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
             />

            <select 
               value={category}
                onChange={e => setCategory(e.target.value)}
                >
                    <option value="All">All</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Office">Office</option>

                </select>


                <select value={sort} onChange={e => setSort(e.target.value)}>
                    <option value="default">Default</option>
                    <option value="asc">Prix croissant</option>
                    <option value="desc">Prix décroissant</option>

                </select>

                <p>{sortedProducts.length} products found</p>


      {/* { filteredProducts.map(product => ( */}

         {sortedProducts.length === 0 ? (
         <p>No products found</p>
         ): (

        sortedProducts.map(product => (
            <ProductCard
             key={product.id}
             name={product.name}
             category={product.category}
             price={product.price}
            />
        ))
    )}
    </div>

    
)

}
