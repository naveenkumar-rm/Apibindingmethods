import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
import DataTable, { SortOrder } from 'react-data-table-component';
import Swal from "sweetalert2";

const Employeebinding = () => {

  const [user, setUser] = useState([]);
  const [details, setDetails] = useState({
    "employeeId": 0
  })



  function getuser() {
    axios.get('http://208.109.34.247:8012/Employee/GetAllEmployeeDetails')
      .then((Response) => {
        setUser(Response.data.employeeList);
      })
      .catch(err => console.log(err));
  }

  useEffect(() => {
    getuser();
  }, []);

  function Deleteuser(employeeId) {
    const deletePayload = {
      employeeId: employeeId,
      removedRemarks: "Employee removed",
      createdBy: 1
    };

    axios.post("http://208.109.34.247:8012/Employee/RemoveEmployee", deletePayload)
      .then(res => {
        console.log("Deleted:", res.data);
        Swal.fire({
          title: "Student Deleted",
          icon: "success",
          draggable: true
        });
        getuser();
      });
  }

  function handleChange(e) {
    setDetails({ ...details, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()


    axios.post("http://208.109.34.247:8012/Employee/InsertEmployee", details)
      .then(res => {
        console.log(res.data);
        getuser()
      })

    setDetails({
      employeeId: 0,
      employeeName: "",
      userName: "",
      mobile: ""
    })

    alert("data saved")
  }

  let col = [
    {
      name: 'ID',
      selector: row => row.employeeId,
    },
    {
      name: 'Name',
      selector: row => row.employeeName,
    },
    {
      name: 'Mobile',
      selector: row => row.mobile,
    },
    {
      name: 'Username',
      selector: row => row.userName,
    },
    {
      name: 'Delete',
      selector: row => <Button onClick={() => Deleteuser(row.employeeId)}>Delete</Button>
    },
    {
      name: 'Update',
      selector: row => <Button>Update</Button>
    }
  ]
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' placeholder='employeeName' name='employeeName' onChange={handleChange}></input>
        <input type='text' placeholder='password' name='password' onChange={handleChange}></input>
        <input type='text' placeholder='confirmPassword' name='confirmPassword' onChange={handleChange}></input>
        <input type='text' placeholder='mobile' name='mobile' onChange={handleChange}></input>
        <input type='text' placeholder='userName' name='userName' onChange={handleChange}></input>
        <button>submit</button>
      </form>
      <DataTable
        columns={col}
        data={user}

        pagination
        highlightOnHover
        selectableRows
      />


    </div>
  );
}

export default Employeebinding;
