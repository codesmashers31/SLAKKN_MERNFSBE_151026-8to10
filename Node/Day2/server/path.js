import path from 'path'
import fs from 'fs'
import process from 'process'

import dotenv from 'dotenv'

// const filePath = path.resolve("demo.txt")
const filePath = path.join("node","notes")
// console.log(filePath);

dotenv.config()

// const fileName = path.basename(filePath)

// console.log(fileName);

// const folderName = path.dirname(filePath)

// console.log(folderName);

// const extenName = path.extname(filePath)

// console.log(extenName);


// const fullPath = path.resolve(filePath)

// console.log(fullPath);


// file





// fs.writeFile(filePath,"Name: Bala\n",{flag:"wx"},()=>{
//     console.log("File Created");
    
// })

// fs.readFile(filePath,"utf-8",(_,datas)=>{
    
    
//     console.log(datas);


    
// })

// fs.appendFile(filePath,"Course:MERN\n",()=>{
//     console.log("File Updated");
    
// })

// fs.unlink(filePath,()=>{
//     console.log('File deleted');
    
// })


// fs.mkdir(filePath,{recursive:true},()=>{
//     console.log('folder Created');
    
// })


// fs.writeFile("demo.txt","text is the node",{flag:"wx"},()=>{
//     console.log('File created');
    
// })


// process


// const name = process.argv[1] || "Bala"


// console.log(name);

// console.log(process);


// const port = process.env.PORT || 3000

// console.log(port);

const working = process.cwd()
const arck = process.platform
 
console.log(arck);
