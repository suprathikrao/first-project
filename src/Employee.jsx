import React, { useState } from "react";

const Employee = () => {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const empdetails = {name,roll,email,dept}
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(empdetails);
  };

  return (
    <div className="empForm">
      <div className="section">
        <form onSubmit={handleSubmit}>
          <label>Employee Name</label>
          <br />
          <input
            type="text"
            value={name}
            name='name'
            onChange={(e) => setName(e.target.value)}
          />
          <br />

          <label>Employee Roll</label>
          <br />
          <input
            type="text"
            value={roll}
            roll='roll'
            onChange={(e) => setRoll(e.target.value)}
          />
          <br />

          <label>Employee Email</label>
          <br />
          <input
            type="email"
            value={email}
            email='email'
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />

          <label>Employee Dept</label>
          <br />
          <input
            type="text"
            value={dept}
            dept='dept'
            onChange={(e) => setDept(e.target.value)}
          />
          <br />
          <br />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Employee;