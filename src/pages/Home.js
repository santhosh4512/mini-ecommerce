import { Fragment, useEffect, useState } from "react";
import Productcard from "../components/Productcard";
import { createSearchParams, useSearchParams } from "react-router-dom";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [searchParams,setSearchParams]=useSearchParams()

  useEffect(() => {

    fetch(process.env.REACT_APP_API_URL + "/products?"+searchParams)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setProducts(res.products);
      })
      .catch((err)=>{
        console.log(err);
      })

  }, [searchParams]);


  return (
    <Fragment>

      <h1 className="text-center mt-4">
        Latest Products
      </h1>


      <section className="container mt-5">

        <div className="row">

          {
            products.map((product)=>(
              
              <Productcard
                key={product._id}
                product={product}
              />

            ))
          }

        </div>

      </section>


    </Fragment>
  );

}