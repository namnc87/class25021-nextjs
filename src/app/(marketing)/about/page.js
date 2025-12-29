import styles from './about.module.css';

export const metadata = {
    title: "Về chúng tôi",
    description: "Đây là trang giời thiệu về chúng tôi"
}

export default function AboutPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>About Us</h1>
            <p>This is the about page</p>
        </div>
    );
}