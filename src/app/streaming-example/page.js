import { Suspense } from "react";
import SlowComponent from "./slow-component";

function LoadingFallback() {
    return (
        <div>
            <h3>Đang tải SlowComponent ...</h3>
            <p>Vui lòng đợi khi dữ liệu đang được tải</p>
        </div>
    )
}

export default function StreamingExamplePage() {
    return (
        <div>
            <h1>StreamingExamplePage</h1>
            <p>Phần này sẽ hiển thị ngay lập tức</p>

            <Suspense fallback={<LoadingFallback/>}>
                <SlowComponent/>
            </Suspense>

            <div>
                <h3>Thành phần khác</h3>
                <p>Thành phần này cũng hiển thị ngay lập tức</p>
            </div>
        </div>
    )
}