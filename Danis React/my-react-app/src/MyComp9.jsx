import {useParams} from 'react-router-dom'

function MyComp9() {

    function myFun(){
        count++;
        document.getElementById('a').textContent= count;
    }

    let count =0;
  return (
<>
 <span id='a'>Count : {count}</span>
 <br/>

 <button onClick={myFun}>ClickMe</button>

</>    
  )
}

export default MyComp9