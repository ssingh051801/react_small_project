import React, { useState } from "react";

function MyComp10() {
  let [formData, setFormData] = useState({});
  function kuchBhe(event){
    // console.log(event.target.name," ",event.target.value);
    // let [name , value] = event.target;
    let name= event.target.name;
    let value= event.target.value;

    setFormData({...formData,[name]:value});
    console.log(formData);
    
  }
  function formHandler(event) {
    event.preventDefault();
    kuchBhe(event)
    console.log(formData)
  }
  return (
    <>
      <form onSubmit={formHandler}>
        Name: <input type="text" name="unm" onInput={(event)=>kuchBhe(event)} />
        <br />
        Password: <input type="password" name="pwd" onInput={(event)=>kuchBhe(event)} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default MyComp10;