import React from 'react'

function myFun(nm){
    alert("hello " + nm );
}

function MyComp8() {
  return (
    <>

    <hr color='green' /> 
    <h1 align='center'>Componet - 8</h1>
    <hr color='green' /> 
    < button style={{backgroundColor:"red"}}  onClick={ ()=> myFun('Shivendra ')}>submit</button>
    
    </>
  )
}

export default MyComp8;