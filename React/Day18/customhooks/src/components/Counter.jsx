import countersprocess from "../hooks/countersprocess";


const Counter = () => {
  
    const {count,increment,decrement,reset} = countersprocess(0)


  return (
      <>
          <h1>{ count }</h1>
          <button onClick={increment}>InCrement</button>
          <button onClick={decrement}>DeCrement</button>
          <button onClick={reset}>Reset</button>
    </>
  );
};

export default Counter;