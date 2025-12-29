
const courses = [
    {   
        id: 1,
        name: "Khóa học JS",
        categories: ["js","beginer"] 
    },
    {   
        id: 2,
        name: "Khóa học React",
        categories: ["js","beginer","frontend"] 
    },
    {   
        id: 3,
        name: "Khóa học Next",
        categories: ["js","advance","frontend"] 
    },
    {   
        id: 4,
        name: "Khóa học Express",
        categories: ["js","beginer", "backend"] 
    },
    {   
        id: 5,
        name: "Khóa học Nest",
        categories: ["js","advance","backend"] 
    },
    {   
        id: 6,
        name: "Khóa học Python",
        categories: ["Python","beginer"] 
    }    
]


function checkCategory(cat, categories) {
    return categories.includes(cat);
}


export default async function CoursesPage({ params }) {
    const { slug } = await params;
    console.log(slug);

    let coursesFilter = courses;
    if (slug) {
        coursesFilter = courses.filter(course => 
            slug.every(s => checkCategory(s, course.categories))
        )
    }

    return (
        <div>
            <h2>Courses List</h2>
            {
                coursesFilter.map((course) => (
                    <div key = {course.id}>
                        <h4>ID:{course.id}</h4>
                        <p>{course.name}</p>
                    </div>
                ))
            }
        </div>
    );
};