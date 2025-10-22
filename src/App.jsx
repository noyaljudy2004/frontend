import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [studentDetails, setStudentDetails] = useState({ name: "", mark: "" });
  const [allStudents, setAllStudents] = useState([]);
  const [editId, setEditId] = useState(null); // track if editing mode is active

  useEffect(() => {
    handleShow();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    const { name, mark } = studentDetails;

    if (name && mark) {
      if (editId) {

        await axios.put(`https://sample-0hqk.onrender.com/students/${editId}`, studentDetails);
        setEditId(null);
      } else {

        await axios.post('https://sample-0hqk.onrender.com/students', studentDetails);
      }

      setStudentDetails({ name: "", mark: "" });
      handleShow();
    } else {
      alert("Please fill the form");
    }
  };

  const handleShow = async () => {
    const res = await axios.get('https://sample-0hqk.onrender.com/students');
    setAllStudents(res.data);
  };

  const handleDelete = async (stdid) => {
    await axios.delete(`https://sample-0hqk.onrender.com/students/${stdid}`);
    handleShow();
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setStudentDetails({ name: student.name, mark: student.mark });
  };

  return (
    <div className='container text-center'>
      <h3 className='text-danger mt-3 p-3'>Enter Student Details</h3>

      <form className='border border-3 shadow p-3'>
        <div className='my-3'>
          <input
            value={studentDetails.name}
            onChange={(e) => setStudentDetails({ ...studentDetails, name: e.target.value })}
            type="text"
            className='form-control'
            placeholder='Student name'
          />
        </div>

        <div className='my-3'>
          <input
            value={studentDetails.mark}
            onChange={(e) => setStudentDetails({ ...studentDetails, mark: e.target.value })}
            type="text"
            className='form-control'
            placeholder='Mark'
          />
        </div>

        <button onClick={handleUpload} className='bg-success fw-bold btn'>
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <h3 className='text-success mt-5'>Data Set</h3>

      <div className="container p-5">
        {allStudents?.length > 0 ? (
          <table className='table'>
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Mark</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allStudents.map((std, index) => (
                <tr key={std.id}>
                  <td>{index + 1}</td>
                  <td>{std.name}</td>
                  <td>{std.mark}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(std)}
                      className='btn btn-warning btn-sm me-2'
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(std.id)}
                      className='btn btn-danger btn-sm'
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-danger fw-bold my-5 container">No details yet</div>
        )}
      </div>
    </div>
  );
}

export default App;
