"use client";

import React, { useState } from "react";
import ServerComponent from "../ServerComponent/ServerComponent";
import { useSearchParams } from "next/navigation";
// import ServerComponent from "../ServerComponent/ServerComponent";

export default function InteractiveWelcome({ children }) {

    const searchParams = useSearchParams();
    const category = searchParams.get('category') || "phone";
    const price = searchParams.get('price') || "123";

    console.log(category, price);

    const [ count, setCount ] = useState(0);

    const handleClick = (e) => {
        setCount(prevCount => prevCount + 1);
    }

    return (
        <div>
            <p>Counter: {count}</p>
            <button onClick={handleClick}>Increase</button>
            {/* Không dùng cách này */}
            {/* <ServerComponent/> */}
            { children }
        </div>
    );
}