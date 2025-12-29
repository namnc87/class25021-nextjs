import Image from "next/image";
import styles from "./page.module.css";
import InteractiveWelcome from "@/components/InteractiveWelcome/InteractiveWelcome";
import ServerComponent from "@/components/ServerComponent/ServerComponent";
import ClientComponent from "@/components/ClientComponent/ClientComponent";

export default async function Home({ searchParams }) {
  // const keywords = await searchParams;
  // console.log(keywords);

  // const { category, price } = await searchParams;
  const { category='abc', price="123" } = await searchParams;
  console.log(category, price);


  const nonSerializableProp = () => {
    console.log("Hello from a non-serializable Prop");
    return "Hello from a non-serializable Prop";
  }
  return (
    <div>
      <h1>Welcome to Next.js</h1>
      {/* <InteractiveWelcome/> */}
      <InteractiveWelcome>
        <ServerComponent />
      </InteractiveWelcome>

      <ClientComponent serializableProp={"Hello Kha Nguyen"} />
      {/* <ClientComponent serializableProp={nonSerializableProp} /> */}
    </div>
  );
}
