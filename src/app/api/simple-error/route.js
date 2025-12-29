import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        throw new Error("Đây là lỗi có chủ đích");
        return NextResponse.json({ message: "Thành công" })
    } catch (error) {
        console.error("Lỗi:", error.message);
        return NextResponse.json({
            message: "Đã xảy ra lỗi khi xử lý yêu cầu",
            error: error.message,
            code: "API_ERROR_001"
        }, {status: 500})
    }
}