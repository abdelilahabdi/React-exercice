    export default function ProductCard({name , category , price}) {
        return (
            <div>
                <h2>{name}</h2>
                <p>{category}</p>
                <p>{price} MAD</p>
            </div>
        )
    }