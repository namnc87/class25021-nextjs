

async function fetchData() {
    await new Promise(resolve => setTimeout(resolve, 3000));
    return "Dữ liệu trả về từ SlowComponent";
}

export default async function SlowComponent() {
    const data = await fetchData();

    return (
        <div>
            <h3>SlowComponent</h3>
            <p>{data}</p>
        </div>
    )
}