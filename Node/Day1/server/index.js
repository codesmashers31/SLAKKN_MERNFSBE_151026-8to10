import http from 'http'
import sum, { looing, muilty } from './control/sum.js'


const port = 5000

const app = http.createServer()

console.log(sum(10,12));


console.log(muilty(20,38));

console.log(looing(1,2,3,4,5,6,7,8,9,298,28));



app.listen(port,()=>{
    console.log(`Server Running on http://localhost:${port}`);
    
})
