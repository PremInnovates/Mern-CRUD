import React, {useState, useEffect} from 'react'
import axios from 'axios'
import CourseRow from '../components/CourseRow'

const ViewCoursesPage = () => {
    const [courses, setCourses] = useState([])

    useEffect(() => {
        axios.get("http://localhost:3000/courses")
        .then((res) => setCourses(res.data))
        .catch((error) => console.log(error))

    }, [])

    return (
        <div>

            <h2>All Courses</h2>

            <table border="2" cellpadding="10">
                <thread>
                    <tr>
                        <th>Course ID</th>
                        <th>Course Name</th>
                        <th>Instructor</th>
                        <th>Duration</th>
                        <th>Fees</th>
                    
                    </tr>
                </thread>
                <tbody>
                    {courses.length > 0 ? (courses.map((course)=>
                    (<courseRow key={course._id} course={course} />))
                    ) : (
                        <tr>
                            <td colspan="6">No Course Found</td>
                        </tr>
                
                )}
                </tbody>
            
            
            </table>
        </div>
    )

}
export default ViewCoursesPage