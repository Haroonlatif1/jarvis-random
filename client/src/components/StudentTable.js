import React from "react";

const StudentTable = ({ students }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Class</th>
          <th>Serial Number</th>
          <th>Fee Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student._id}>
            <td>{student.name}</td>
            <td>{student.className}</td>
            <td>{student.serialNumber}</td>
            <td>{student.feeStatus.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;