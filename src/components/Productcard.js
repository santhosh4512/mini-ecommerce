import { Link } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';


export default function ProductCard({ product }) {

    if (!product) {
        return null;
    }

    return (
        <div className="col-sm-12 col-md-6 col-lg-3 my-3">


            <div className="card p-3 rounded h-100">


                <img
                    className="card-img-top mx-auto"
                    style={{
                        height:"200px",
                        width:"100%",
                        objectFit:"contain"
                    }}
                    src={`http://localhost:8000${product.images[0].image}`}
                    alt={product.name}
                />



                <div className="card-body d-flex flex-column">


                    <h5 className="card-title">

                        <Link to={`/product/${product._id}`}>
                            {product.name}
                        </Link>

                    </h5>



                    {/* Rating */}

                    <div className="ratings mt-auto mb-2">

                        {[1,2,3,4,5].map((star)=>(

                            <i
                                key={star}
                                className={
                                    star <= product.ratings
                                    ? "fas fa-star text-warning"
                                    : "far fa-star"
                                }
                            ></i>

                        ))}

                    </div>




                    <p className="card-text">
                        ${product.price}
                    </p>




                    <Link
                        to={`/product/${product._id}`}
                        id="view_btn"
                        className="btn btn-block btn-danger"
                    >

                        View Details

                    </Link>



                </div>


            </div>


        </div>
    );
}