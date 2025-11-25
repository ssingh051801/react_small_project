function MyComp2(){

    let userName = "Surya Kumar"
    let age= 30;
    let hobbies =[ "Swim", "Climbing" ,"Dance"]
    let userData = {
        id:1001,
        unm:"Shivendra"
    };


    return(
        <>
        {userData.unm}
       <hr color='orange' size='10'/>
       <h2 align='center'>MyComponent 2</h2>
       <h3 align='center'>Welcome {userName}</h3>
       <h3 align='center'>Hobbies {hobbies}</h3>
       <hr color='orange' size='10'/>

       <ul>
        {
            hobbies.map(element =>(
                <li>{element}</li>
            )

            )
        }

       </ul>

     
       </>
              

    );
}

export default MyComp2;