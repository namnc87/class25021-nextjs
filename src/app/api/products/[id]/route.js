import { NextResponse } from "next/server";

export async function GET(request,{ params }) {
    const { id } = await params;

    return NextResponse.json({
        message:`Ban đang xem sản phẩm có ID: ${id} `,
        productId: id
    })
}