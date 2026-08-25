import StudentCard from "./assets/studentCard"
import studentCourses from "./assets/components/studentCourses"

function App(){
  return(
    <div>
      <StudentCard
      name = "Mike Stephen Chan"
      studentNum = {202402871}
      course = "BSCS"
      section = "3-6"
      />

      <studentCourses
      courseCode = "DCIT 26"
      subjectName = "App Dev & Emerging Tech"
      classroom = "CCL 305"
      />
    </div>
  )
}
export default App