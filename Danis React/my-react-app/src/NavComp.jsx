import {BrowserRouter , Routes , Route} from 'react-router-dom'
import MyComp3 from './MyComp3';
import MyComp2 from './MyComp2';
import NavBar from './NavBar';

function NavComp(){


    return(
        
        <>
        <BrowserRouter>
             <NavBar/>
            <Routes>
                <Route path='/' element={<MyComp3/>} />
                <Route path='/myComp2' element={<MyComp2/>} />
                <Route path='/dept'>
                      <Route path='cs/:id' element={<CsDept/>} />
                </Route>
            </Routes>
        </BrowserRouter>
        </>


    );

}
 export default NavComp;