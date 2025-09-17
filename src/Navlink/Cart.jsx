import "../App.css"
export const Cart = ({ cart }) => {
  return (
    <div>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              <div className="items">
                <div className="item1">
                  <div className="carImg">
                    <figure>
                        <img src={item.image} alt="" height="50px" />
                    </figure>
                  </div>
                  <div className="daetails">
                    <p>{item.name}</p>
                    <p>{item.price}</p>
                  </div>
                </div>
                <div className="item2">
                  <button>-</button>
                  <p>{0}</p>
                  <button>+</button>
                </div>
                <div className="item3">
                  <h3>Rs- {item.price}</h3>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <p>Total- </p>
      <button>Check out</button>
    </div>
  );
};
