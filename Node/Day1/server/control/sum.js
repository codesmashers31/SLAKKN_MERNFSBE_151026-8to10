import { log } from "console"

const sum = (a,b)=>{
    
    return a+b

}

export default sum



export const muilty = (a,b)=>{

    return a*b

}


export const looing = (...num)=>{

    //console.log(num);
    


   let sum = 0

   for(let i = 0;i<num.length;i++){

    //console.log(num[i]);
    
        
         sum += num[i]
     
   }

return sum

}