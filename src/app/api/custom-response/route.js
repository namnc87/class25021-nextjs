import { NextResponse } from "next/server";

export async function GET(request) {
    return NextResponse.json({
        message: "This response has custom headers"
    },{
        status: 202,
        headers:{
            "x-message": "Hello",
            "Cache-Control":"no-store"
        }

    })
}