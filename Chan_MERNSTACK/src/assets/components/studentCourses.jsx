function studentCourses({coursecode, subjectname, classroom, section}){
    return(
        <div>
        <props className="text-x1 text-purple-500">
            Course Code: {coursecode}<br></br>
            Subject Name: {subjectname}<br></br>
            Classroom: {classroom}<br></br>

        </props>
        </div>
    )
}
export default studentCourses