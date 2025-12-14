import { useState } from "react";

export default function Card({ productInfo, handleDelete, index }) {
  const [counter, setCounter] = useState(0);
  function increaseCounter() {
    setCounter(counter + 1);
  }

  function decreaseCounter() {
    if(counter !== 0){
        setCounter(counter - 1);
    }
    
  }
  return (
    <>
  <div className="col-sm-6 col-md-4 col-lg-3">
    <div className="product-card bg-white rounded-3 overflow-hidden shadow h-100 d-flex flex-column position-relative">
      
      <div className="product-img">
        <img
          src={productInfo.imageCover}
          alt=""
          className="w-75 d-block m-auto"
        />
        {productInfo.priceAfterDiscount ? <span className="badge text-bg-warning position-absolute px-3">Sale</span> : ""}
      </div>

      <div className="product-info px-3 pb-3 d-flex flex-column flex-grow-1">

        <h2 className="h3">{productInfo.title}</h2>

        <div className="d-flex justify-content-between">
          <h3 className="h5">{productInfo.category.name}</h3>
          {productInfo.priceAfterDiscount ? <div className="d-flex flex-column">
             <del>{productInfo.price} L.E</del> 
             <span className="text-warning price-sale">{productInfo.priceAfterDiscount} L.E</span>
          </div> : <span>{productInfo.price} L.E</span>}
        </div>

        <p className="text-body-secondary">{productInfo.description}</p>

        {/* خلي الجزء اللي فوق يتمدّ، واللي تحت ينزل تحت */}
        <div className="mt-auto">
          <div className="counter d-flex justify-content-between mb-3">
            <button className="btn btn-outline-dark" onClick={decreaseCounter}>
              –
            </button>

            <span>{counter}</span>

            <button className="btn btn-outline-dark" onClick={increaseCounter}>
              +
            </button>
          </div>

          <button
            className="btn btn-danger w-100"
            onClick={() => handleDelete(index)}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  </div>
</>

  );
}
