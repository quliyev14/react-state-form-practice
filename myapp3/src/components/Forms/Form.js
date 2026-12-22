import { useRef, useState } from "react"
import "./Form.css"

export default function Form({ sendData }) {

    const users = {
        name: "",
        surname: "",
        fatherName: "",
        age: "",
        email: "",
        password: "",
        studentId: "",
    };

    //yeni dersden goturdum
    const input = useRef(null);

    const [user, setUser] = useState(users);

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        sendData(user);

        setUser(users);

        input.current.focus();
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Student Registration</h2>

            <label>
                Name
                <input ref={input} name="name" value={user.name} onChange={handleChange} />
            </label>

            <label>
                Surname
                <input name="surname" value={user.surname} onChange={handleChange} />
            </label>

            <label>
                Father Name
                <input name="fatherName" value={user.fatherName} onChange={handleChange} />
            </label>

            <label>
                Age
                <input name="age" value={user.age} onChange={handleChange} />
            </label>

            <label>
                Email
                <input name="email" value={user.email} onChange={handleChange} />
            </label>

            <label>
                Password
                <input type="password" name="password" value={user.password} onChange={handleChange} />
            </label>

            <label>
                Student ID
                <input name="studentId" value={user.studentId} onChange={handleChange} />
            </label>

            <button type="submit">Submit</button>
        </form>
    )
}