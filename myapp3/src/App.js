import "./App.css";
import { useState } from "react";
import Form from "./companent/Forms/Form";
import StudentsInfo from "./companent/Info/StudentsInfo";

export default function App() {
  const [student, setStudent] = useState(null);

  return (
    <div className="app">
      <div className="left">
        <Form sendData={setStudent} />
      </div>

      <div className="right">
        <StudentsInfo student={student} />
      </div>
    </div>
  );
}