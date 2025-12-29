import Link from "next/link";
import { posts } from "../page";
import BlogIdDisplay from "./BlogIdDisplay";
import Image from "next/image";

// export const dynamicParams = false; tfalse: tra ve trang default
//true: tra ve noi dung da code
export const dynamicParams = true;

export async function generateMetadata({ params }){
    const { blogId } = await params;
    const post = posts.find(p => p.id === blogId);

    if (!post) {
        return {
            title:"Không tìm thấy bài viết"
        }
    }

    return {
        title: post.title,
        description: `Ban đang xem bài viết về ${post.description}`
    }

}


export async function generateStaticParams() {
    return posts.map(post => ({
            blogId: post.id
        }));
}

export default async function BlogDetailPage({ params }) {
    console.log('BlogDetailPage rendering');

    const { blogId } = await params;

    //Nếu lấy data từ API thì thay hàng dưới thành fetch data
    const post = posts.find(p => p.id === blogId);

    return (
        <div>
            <h3>Blog Details Page - {blogId}</h3>

            {/* <img
            src="/next.svg"
            alt="Sample Image"
            /> */}

            <Image
                src="/next.svg"
                alt="Sample Image"
                width={250}
                height={100}
            />

            {post ?
            (<>
                <h1>{post.title}</h1>
                <p>{post.description}</p>
            </>) : 
            (<>
                <h1>Không tìm thấy bài viết</h1>
                <Link href="/blog">Go to Blog</Link>
            </>)}

            <BlogIdDisplay/>
        </div>
    )
}