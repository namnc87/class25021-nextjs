import { NextResponse } from "next/server";

export async function GET(request,{ params }) {
    const { slug } = await params;
    console.log(slug);

    if (slug) {
        return NextResponse.json({
        message:`Ban đang xem bài viết tại đường dẫn: docs/${slug.join('/')} `,
        pathSegment: slug
    })
    }

    return NextResponse.json({
        message:`Ban đang xem trang chính blog} `,
        pathSegment: []
    })

}