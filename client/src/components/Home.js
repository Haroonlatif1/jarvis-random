// File: client/src/components/Home.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import StudentTable from "./StudentTable";

const Home = () => {
  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/students/${className}`);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (className) fetchStudents();
  }, [className]);

  return (
    <div>
      <h2>Class Selection</h2>
      <select onChange={(e) => setClassName(e.target.value)}>
        <option value="">Select a Class</option>
        <option value="1">Class 1</option>
        <option value="2">Class 2</option>
        <option value="3">Class 3</option>
      </select>
      {students.length > 0 && <StudentTable students={students} />}
    </div>
  );
};

export default Home;