import { NextRequest, NextResponse } from "next/server";

let requestCount = 0;
export function middleware(req:NextRequest) {
    requestCount++;
    if (req.nextUrl.pathname.startsWith("/api/user")) {
        console.log("req count",requestCount)
       return NextResponse.next()
   }
}