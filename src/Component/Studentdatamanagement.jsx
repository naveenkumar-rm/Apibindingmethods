import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
import DataTable from 'react-data-table-component'
import Swal from "sweetalert2";


const Studentdatamanagement = () => {
    const [student, setStudent] = useState([])
    const [addstudent, setaddStudent] = useState({
        "_id": " ",
        "studentId": " ",
        "name": " ",
        "rollno": " ",
        "year": " ",
        "department": " ",
        "gender": " ",
        "__v": 0
    })
    const [type, setType] = useState(false)

    function getStudent() {
        axios.get('http://92.205.109.210:8051/api/getall')
            .then((std) => {
                setStudent(std.data.data)
            })
    }
    function Handlechange(e) {
        setaddStudent({ ...addstudent, [e.target.name]: e.target.value })
    }
    function Handlesubmit() {
        if (type) {
            axios.post(`http://92.205.109.210:8051/api/update/${addstudent.studentId}`,addstudent)
                .then((s) => {
                    console.log(s.data);
                    getStudent()
                })
            Swal.fire({
                title: "Student Added",
                icon: "success",
                draggable: true
            });
        }else{
    axios.post('http://92.205.109.210:8051/api/create', addstudent)
        .then((s) => {
            console.log(s.data);
            getStudent()
        })
    Swal.fire({
        title: "Student Added",
        icon: "success",
        draggable: true
    });
}
    setaddStudent({
        "_id": "",
        "studentId": "",
        "name": "",
        "rollno": "",
        "year": "",
        "department": "",
        "gender": "",
        "__v": 0
    })
}


function DeleteStudent(studentId) {


    axios.post(`http://92.205.109.210:8051/api/delete/${studentId}`)
        .then(res => {
            console.log("Deleted:", res.data);
            Swal.fire({
                title: "Student Deleted",
                icon: "success",
                draggable: true
            });
            getStudent();
        });
}


useEffect(() => {
    getStudent()
}, [])

let col = [
    {
        name: 'name',
        selector: row => row.name,
    },
    {
        name: 'rollno',
        selector: row => row.rollno,
    },
    {
        name: 'year',
        selector: row => row.year,
    },
    {
        name: 'department',
        selector: row => row.department,
    },
    {
        name: 'gender',
        selector: row => row.gender,
    },
    {
        name: "Action",
        selector: row => (
            <button onClick={() => DeleteStudent(row.studentId)}>Delete</button>
        )
    },
    {
        name: "Action",
        selector: row => (
            <button onClick={() => Updatestudent(row)}>Updatestudent</button>
        )
    }

]

function Updatestudent(ew) {
    setaddStudent(ew)
    setType(true)
    
}
return (
    <div>
        <form onSubmit={Handlesubmit}>
            <input placeholder='_id' name='_id' onChange={Handlechange} value={addstudent._id} disabled />
            <input placeholder='studentId' name='studentId' onChange={Handlechange} value={addstudent.studentId}/>
            <input placeholder='name' name='name' onChange={Handlechange} value={addstudent.name} />
            <input placeholder='rollno' name='rollno' onChange={Handlechange} value={addstudent.rollno} />
            <input placeholder='year' name='year' onChange={Handlechange} value={addstudent.year} />
            <input placeholder='department' name='department' onChange={Handlechange} value={addstudent.department} />
            <input placeholder='gender' name='gender' onChange={Handlechange} value={addstudent.gender} />
            <input placeholder='__v' name='__v' onChange={Handlechange} value={addstudent.__v} />
            {type==true?<button>Update</button>:<button>ADD</button>}
        </form>

        <DataTable
            columns={col}
            data={student}

            pagination
            highlightOnHover
            selectableRows
        />
    </div>
)
}

export default Studentdatamanagement
