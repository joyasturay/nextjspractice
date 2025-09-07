import { status } from './../../../../node_modules/effect/src/Fiber';
import { NextRequest } from "next/server"
import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export async function GET(){
   return Response.json({
    email:"hello"
   })
}

export async function POST(req:NextRequest){
    const body=await req.json()
    try{
    const user=await prisma.user.create({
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
    })
}
}