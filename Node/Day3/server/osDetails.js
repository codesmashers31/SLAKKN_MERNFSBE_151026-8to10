import fs from 'fs'
import path from 'path'
import os from 'os'
import process from 'process'


const osDetails = async ()=>{

    const folder = path.join(process.cwd(),"node","notes","os")

    const file = path.join(folder,"os-details.txt")

    fs.mkdirSync(folder,{recursive:true})

    const details = `OS:Details ${os.platform()}, ${os.arch()},${os.hostname()}`
  
    fs.writeFileSync(file,details,"utf-8")

    console.log('File Created');

    fs.readFile(file,'utf-8',(_,datas)=>{

        console.log(datas);
        
    })


}

export default osDetails