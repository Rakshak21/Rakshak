import React from "react";

function ProductCart{ Show usages new*
    const product : [{id: Number,name:String,pr... =[
        {id:1,name:"Diary milk",price:10},
        {id:2,name:"Ferraro Rocher",price:240},
        {id:3,name:"Kinder Joy",price:40},
    ]
    return(
        <>
          {product.map((pro :{.})=>(
              <div key={pro.id}>
                {pro.name} : ₹ {pro.price}
                <button>Add to Cart</button>
              </div>
          ))}
        
        </>
    )

}

export default ProductCart;