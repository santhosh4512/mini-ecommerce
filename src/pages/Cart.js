import React, { Fragment, useState } from 'react'
import { toast } from 'react-toastify';

const Cart = ({ cartitems, setcartitems }) => {

  const [complete, setcomplete] = useState(false);



  function increase(item) {

    if(item.qty >= Number(item.product.stock)) return;


    const updateitems = cartitems.map((i)=>{

      if(i.product._id === item.product._id){

        return {
          ...i,
          qty:i.qty + 1
        }

      }

      return i;

    });


    setcartitems(updateitems);

  }




  function decrease(item){


    if(item.qty <= 1) return;


    const updateitems = cartitems.map((i)=>{


      if(i.product._id === item.product._id){

        return {
          ...i,
          qty:i.qty - 1
        }

      }


      return i;

    });


    setcartitems(updateitems);

  }




  function removeCart(item){


    const updateitems = cartitems.filter((i)=>{

      return i.product._id !== item.product._id;

    });


    setcartitems(updateitems);

  }





function placeOrderHandler(){


const orderData = {


    cartitems: cartitems,


    amount: cartitems.reduce(

        (total,item)=>

        total + item.product.price * item.qty,

        0

    )


};



console.log(orderData);



fetch("http://localhost:8000/api/v1/order",{


    method:"POST",


    headers:{


        "Content-Type":"application/json"

    },


    body:JSON.stringify(orderData)


})


.then(res=>res.json())


.then(data=>{


    console.log(data);


    setcartitems([]);

    setcomplete(true);


})


}



  return (

    <div className="container container-fluid flex-grow-1">


      {
        complete ?

        <h2 className="text-center mt-5 text-success">
          Your order placed successfully 🎉
        </h2>


        :

        <>


        <h2 className="mt-5">
          Your Cart: <b>{cartitems.length} items</b>
        </h2>



        <div className="row d-flex justify-content-between">



        <div className="col-12 col-lg-8">



        {
        cartitems.map((item,index)=>(


        <Fragment key={index}>


        <hr />


        <div className="cart-item">


        <div className="row align-items-center">



        <div className="col-4 col-lg-3">


        <img
          src={item.image}
          alt={item.product.name}
          style={{
            width:"100px",
            height:"90px",
            objectFit:"contain"
          }}
        />


        </div>





        <div className="col-5 col-lg-3">


        <h6>
          {item.product.name}
        </h6>


        <p>
          {item.product.description}
        </p>


        </div>





        <div className="col-4 col-lg-2">


        <p>
          ${item.product.price}
        </p>


        </div>





        <div className="col-4 col-lg-3">


        <button
          className="btn btn-danger"
          onClick={()=>decrease(item)}
        >
          -
        </button>



        <input
          value={item.qty}
          readOnly
          className="form-control d-inline mx-2"
          style={{width:"60px"}}
        />



        <button
          className="btn btn-primary"
          onClick={()=>increase(item)}
        >
          +
        </button>


        </div>





        <div className="col-4 col-lg-1">


        <button
          className="btn btn-danger"
          onClick={()=>removeCart(item)}
        >

        <i className="fa fa-trash"></i>

        </button>


        </div>




        </div>


        </div>


        </Fragment>


        ))
        }



        </div>





        <div className="col-12 col-lg-3 my-4">


        <div id="order_summary">


        <h4>
          Order Summary
        </h4>


        <hr />



        <p>
          Subtotal:
          <span className="ms-2">

          {
          cartitems.reduce(
            (acc,item)=>acc+item.qty,
            0
          )
          }

          Units

          </span>
        </p>




        <p>

        Total:

        <span className="ms-2">

        $
        {
        cartitems.reduce(
          (total,item)=>
          total + item.product.price * item.qty,
          0
        )
        }

        </span>

        </p>




        <hr />


        <button
          className="btn btn-primary w-100"
          onClick={placeOrderHandler}
        >
          Place Order
        </button>



        </div>


        </div>


        </div>


        </>

      }



    </div>

  )

}


export default Cart