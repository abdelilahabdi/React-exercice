import { useState } from "react";

export default function Counter() {
    const [count , setCount] = useState(0);
    const [step , setStep] = useState(1);
    
    const [previousCount , setPreviousCount] = useState(null) ;

    //  count hewa valeur actuele et setCount hewa mise a jour et 0 valeur initiale 
   // return (
        // <div>
        //     <h1>{count}</h1>   {/* hna 3eredna et affichina valeur actuele dakhil jsx */}

        //      <button onClick={() => setCount(count + 1)}> {/*  mli user cliquer 3la button kansete3emelo secount bach nzido 1 3la valeur actuel */}
        //         increase
        //     </button>
        // </div>
    //)

    function increase() {
        //setCount(count + 1);
        setPreviousCount(count);
        setCount(prev => prev + step)
    }

    function decrease() {
       // setCount(count - 1);
      // setCount(prev => Math.max(0, prev - step));
      setPreviousCount(count);
      setCount(prev => {
        if (prev - step < 0) {
            return 0;
        } else {
            return prev - step ;
        }
      })
    }

    function reset() {
        if(count !== 0) {
            setPreviousCount(count);
            setCount(0);
        }
        
    }

    function undo() {
        setCount(previousCount);
        setPreviousCount(null);
    }


    // function increaseFive() {
    //    // setCount(count + 5);
    //    setCount(prev => prev + 5)
    // }

    // function increaseThree() {
    //     setCount(prev => prev + 1)
    //     setCount(prev => prev + 1)
    //     setCount(prev => prev + 1)
    //     // or  setCount(prev => prev + 3)
    // }


    return (
        <div>
            <h1 style={{color: count >= 10 ? "green" : "black"}}>
                {count}
            </h1>
            
             
            <p style={{ color : count % 2 === 0 ? "blue" : "orange"}} >
                {count % 2 === 0 ? "even" : "odd"}
            </p>
            

            <select value={step} onChange={e => setStep(Number(e.target.value))}>   {/* e.target.value kayjib 9ima li khetar user , kayjib 9ima men element */}
                <option value={1}>1</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
            </select>

            <button onClick={increase}>Increase</button>
            <button onClick={decrease} disabled={count === 0}>  Decrease  </button>
            <button onClick={reset}>Reset</button>
            <button onClick={undo} disabled={previousCount === null}>Undo</button>
            {/* <button onClick={increaseFive}>increase 5</button> */}
            {/* <button onClick={increaseThree}>increase 3</button> */}
        </div>
    )
}