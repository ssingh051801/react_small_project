function MyComp3(){

    let MyCss={
        color:'white',
        backgroundColor:'navy',
        border:'6px solid green'

    }


    return(
        <>
       <hr color='orange' size='10'/>
       <h2>MyComponent 3</h2>
       <hr color='red' size='10'/>

       {/* <p style={{color:'white', backgroundColor:'navy', border:'6px solid green'}}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga maxime eaque, repellat iste, quae autem sed rerum officia enim impedit possimus vel aut animi ut voluptatibus dolor doloribus corrupti maiores.
       </p> */}

       <p style={MyCss}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga maxime eaque, repellat iste, quae autem sed rerum officia enim impedit possimus vel aut animi ut voluptatibus dolor doloribus corrupti maiores.
       </p>
    
        <p className="alert alert-info">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione voluptas ullam aliquam. Corporis aut excepturi temporibus expedita nobis! Voluptatem, eius accusantium repellat asperiores vero fugiat unde et quaerat id iure!
            Atque, animi officia sequi quis reiciendis molestiae. Nisi deserunt quos enim non! Aut nostrum ducimus necessitatibus et rerum error, suscipit minima omnis veritatis maxime fugiat! Repellat soluta ea ipsam itaque.
        </p>


       </>


              

    );
}

export default MyComp3;