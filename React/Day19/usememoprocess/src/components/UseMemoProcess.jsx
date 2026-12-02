import { useMemo, useState } from "react";



const doublethevalue = (num) => {


    for (let i = 0; i < 10000; i++){
        console.log(i);
        
    }
    

     return num*2


}




const UseMemoProcess = () => {
     
    console.log('running');
    

    const [number, setNumber] = useState(0)
    const [theme,setTheme] = useState(false)
    
    


    const result = useMemo(() => {

        return doublethevalue(number)

        
    },[number])

    
    

    const handleChange = (e) => {

        setNumber(e.target.value)
      
    };

    const handleClick = () => {

       setTheme(!theme)
      
    };

    const dark = {
        backgroundColor: "black"
        
    }

      const light = {
        backgroundColor: "gray"
        
    }

  return (
      <>
          <h1>{ number}</h1>
          <p>{result}</p>
        
          
          <input type="text" onChange={handleChange} />

          <button onClick={handleClick}>Theme Change</button>

          <div style={theme?dark:light}>
              Box
          </div>
    </>
  );
};

export default UseMemoProcess;