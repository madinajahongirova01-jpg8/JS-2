

const Productlist =() =>{
    return(
        <div className='flex items-center justify-center flex-wrap'>
            {products.map((product) => (
                <Productitem key={product.id} item={product} />  
            ))}
        </div>
    )
}
export default Productlist