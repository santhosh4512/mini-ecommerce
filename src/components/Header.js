import { Link } from "react-router-dom";
import Search from "./Search";

export default function Header({cartitems}){

    return (  

      <nav className="navbar row bg-black">


        <div className="col-12 col-md-3">

          <div className="navbar-brand">

            <Link to={"/"}>

              <img 
                width="150px" 
                src="/images/logo.png"
                alt="logo"
              />

            </Link>

          </div>

        </div>



        <div className="col-12 col-md-6 mt-2 mt-md-0">

          <Search/>

        </div>




        <div className="col-12 col-md-3 mt-3 text-center">
<Link to={"/cart"}>
 <span className="me-3 text-secondary">
            Cart
          </span></Link>
         


          <span className="badge bg-danger">
            {cartitems?.length || 0}
          </span>


        </div>



      </nav>

    )

}