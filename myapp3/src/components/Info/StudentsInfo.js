import "./StudentsInfo.css";

export default function Info({ student }) {
    if(!student) return null

    return (
        <div>
            {student && (
                <div>
                    <h2>Student Information</h2>
                    <p>Name: {student.name}</p>
                    <p>Surname: {student.surname}</p>
                    <p>Father Name: {student.fatherName}</p>
                    <p>Age: {student.age}</p>
                    <p>Email: {student.email}</p>
                    <p>Student ID: {student.studentId}</p>
                </div>
            )}
        </div>
    );
}