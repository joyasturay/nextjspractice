import { status } from '../../../node_modules/effect/src/Fiber';
import { NextRequest } from "next/server"
import client from "@/db"

export async function GET(){
    const user=await client.user.findMany({ 
        select:{
            id:true,
            username:true,
            password:true
        }
    })
   return Response.json({
    user,
    message:"user fetched"
   })
}

export async function POST(req:NextRequest){
    const body=await req.json()
    try{
    const user=await client.user.create({
        data:{
            username:body.username,
            password:body.password
        }
    })
    return Response.json({
        message:"user signed up",
        user
    })
}catch(e){
    return Response.json({
        message:e
    },{
        status:400
    })
}   
}