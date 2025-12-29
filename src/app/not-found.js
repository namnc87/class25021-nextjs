import Link from "next/link";
import styles from "./not-found.module.css";


export default function NotFound(){
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>404 - Page Not Found</h1>
            <p className={styles.message}>Sorry, the page your are looking for does not exist</p>
            <Link className={styles["home-link"]} href="/">Go to Home</Link>
        </div>
    );
};