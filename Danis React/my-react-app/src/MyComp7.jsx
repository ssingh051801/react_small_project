function ValidMsg() {
    return (
      <>
        <p >User ID and Password is valid</p>
</>
);
}
function InvalidMsg() {
return (
  <>
    <p>User ID and Password is Invalid</p>
  </>
);
}




function Mycomp7(props) {
  let c=null;
  if(props.isValid){
      c=<ValidMsg/>
  }else{
      c=<InvalidMsg/>
  }
return (
  <>
    {c}
  </>
);
}

export default Mycomp7