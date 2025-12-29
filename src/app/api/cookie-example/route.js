import { NextResponse } from "next/server";

export async function GET(request) {
    const response = NextResponse.json({message: "Cookie đã được thiết lập"});
    response.cookies.set("myCookie","Hello Next.js",
        { 
            path:'/',
            maxAge: 60 * 60 * 24
        }
    );

    return response;

}

export async function DELETE(request) {
    const response = NextResponse.json({ message: "Cookie đã được xóa" });
    response.cookies.delete("myCookie");
    return response;
}