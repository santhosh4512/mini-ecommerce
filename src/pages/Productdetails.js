import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';

const Productdetails = ({ cartitems, setcartitems }) => {

    const { id } = useParams();

    const [product, setProduct] = useState({});
    const [qty, setqty] = useState(1);


    useEffect(() => {
        fetch(`http://localhost:8000/api/v1/product/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data.product);
            });
    }, [id]);



    function increase() {
        if (qty >= Number(product.stock)) return;
        setqty(prev => prev + 1);
    }


    function decrease() {
        if (qty > 1) {
            setqty(prev => prev - 1);
        }
    }



    function addtocart() {

        const exist = cartitems.find(
            (item) => item.product._id === product._id
        );


        if (exist) {
            toast.info("Already in cart");
            return;
        }


        setcartitems((state) => [
            ...state,
            {
                product: product,
                qty: qty,

                // image added here
                image: `http://localhost:8000${product.images?.[0]?.image}`
            }
        ]);



        setProduct((prev) => ({
            ...prev,
            stock: prev.stock - qty
        }));


        toast.success("Added to cart");
    }



    if (!product || !product._id) {
        return <h2 className="text-center mt-5">Loading...</h2>;
    }



    return (

        <div className="container mt-5">

            <div className="row d-flex justify-content-around">


                <div className="col-12 col-lg-5">

                    <img
                        src={`http://localhost:8000${product.images?.[0]?.image}`}
                        alt={product.name}
                        height="500"
                        width="500"
                    />

                </div>



                <div className="col-12 col-lg-5 mt-5">


                    <h3>{product.name}</h3>


                    <p>Product ID : {product._id}</p>


                    <hr />


                    <div>⭐ {product.ratings}</div>


                    <hr />


                    <p>Price : ${product.price}</p>



                    <button 
                        onClick={decrease}
                        className="btn btn-danger">
                        -
                    </button>


                    <input
                        type="number"
                        value={qty}
                        readOnly
                        className="mx-2"
                        style={{width:"50px"}}
                    />


                    <button 
                        onClick={increase}
                        className="btn btn-primary">
                        +
                    </button>



                    <button
                        onClick={addtocart}
                        disabled={product.stock == 0}
                        className="btn btn-success ms-3"
                    >
                        Add to Cart
                    </button>



                    <hr />


                    <p>
                        Status:
                        <span className="text-success ms-2">
                            {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                    </p>


                    <hr />


                    <h4>Description:</h4>

                    <p>{product.description}</p>


                    <hr />


                    <p>
                        Sold by: <strong>{product.seller}</strong>
                    </p>


                </div>

            </div>

        </div>

    );
};


export default Productdetails;