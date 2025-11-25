import { Link } from "react-router-dom";
function NavBar(){


    return(
        <>
         <nav>
            <Link to='/'>First Componet</Link>
            <Link to='/myComp2'>Second Componet</Link>
            <Link to="/dept/cs">Cse Dept</Link>    
         </nav>
        </>

    )
}

export default NavBar;