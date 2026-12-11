import StudentCard from "./StudentCard";

function StudentList({students, onDelete, onHandleEnrolled}){
    if(students.length == 0){
        return (
            <p>No students to display ¯\_(ツ)_/¯</p>
        );
    }

    return (
        <div className="list">
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    student={student}
                    onDelete={() => onDelete(student.id)}
                    onHandleEnrolled={() => onHandleEnrolled(student.id)}
                />
            ))}
        </div>
    );
}

export default StudentList;