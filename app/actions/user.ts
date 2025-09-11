"use server"
import client from "@/db"
export default async function signup(username:string,password:string){
    try{
    const user=await client.user.create({
        data:{
            username,
            password
        }
    })
    return true
}catch(e){
    return false
}   
}