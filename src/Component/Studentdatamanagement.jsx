import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import DataTable from 'react-data-table-component';
import { Link } from 'react-router-dom';
import Swal from "sweetalert2";

const Studentdatamanagement = () => {

    // Modal states
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);

    const [showMarksModal, setShowMarksModal] = useState(false);
    const handleCloseMarks = () => setShowMarksModal(false);

    const [selectedStudent, setSelectedStudent] = useState(null);
    const [marksData, setMarksData] = useState(null);

    const [student, setStudent] = useState([]);

    // Student form state
    const [addstudent, setaddStudent] = useState({
        studentId: "",
        name: "",
        rollno: "",
        year: "",
        department: "",
        gender: "",
    });

    // Marks form state
    const [addstudentmark, setaddStudentmark] = useState({
        studentId: "",
        name: "",
        subject1: "",
        subject2: "",
        subject3: ""
    });

    const [type, setType] = useState(false);

    // Fetch students
    function getStudent() {
        axios.get('http://92.205.109.210:8051/api/getall')
            .then((res) => setStudent(res.data.data))
            .catch(err => Swal.fire({ title: "Error", text: err.message, icon: "error" }));
    }

    // Student input
    function Handlechange(e) {
        setaddStudent({ ...addstudent, [e.target.name]: e.target.value });
    }

    // Add / Update student
    function Handlesubmit(e) {
        e.preventDefault();

        const api = type
            ? axios.post(`http://92.205.109.210:8051/api/update/${addstudent.studentId}`, addstudent)
            : axios.post('http://92.205.109.210:8051/api/create', addstudent);

        api.then(() => {
            Swal.fire({ title: type ? "Student Updated" : "Student Added", icon: "success" });
            getStudent();
        });

        // reset form
        setaddStudent({
            studentId: "",
            name: "",
            rollno: "",
            year: "",
            department: "",
            gender: "",
        });

        setType(false);
    }

    // Marks input
    function HandleMarksChange(e) {
        setaddStudentmark({ ...addstudentmark, [e.target.name]: e.target.value });
    }

    // Save marks
    function addmark(e) {
        e.preventDefault();

        axios.post('http://92.205.109.210:8051/api/addmark', addstudentmark)
            .then(() => {
                Swal.fire({ title: "Marks Saved", icon: "success" });
                handleClose();
            });

        // reset marks after save
        setaddStudentmark({
            studentId: "",
            name: "",
            subject1: "",
            subject2: "",
            subject3: ""
        });
    }

    // Delete
    function DeleteStudent(studentId) {
        axios.post(`http://92.205.109.210:8051/api/delete/${studentId}`)
            .then(() => {
                Swal.fire({ title: "Student Deleted", icon: "success" });
                getStudent();
            });
    }

    // Update
    function Updatestudent(row) {
        setaddStudent(row);
        setType(true);
    }

    // Open Add Marks Modal
    const openMarkModal = (row) => {
        setSelectedStudent(row);
        setaddStudentmark({
            studentId: row.studentId,
            name: row.name,
            subject1: "",
            subject2: "",
            subject3: ""
        });

        setShow(true);
    }

    // Open Show Marks Modal
    const openShowMarksModal = (studentId) => {
        axios.get(`http://92.205.109.210:8051/api/getbyidmark/${studentId}`)
            .then((res) => {
                setMarksData(res.data.data);
                setShowMarksModal(true);
            })
            .catch(err => {
                Swal.fire({ title: "Not Found", text: "No marks found!", icon: "error" });
            });
    }

    useEffect(() => {
        getStudent();
    }, []);

    // Columns
    let col = [
        { name: 'Name', selector: row => row.name },
        { name: 'Roll No', selector: row => row.rollno },
        { name: 'Year', selector: row => row.year },
        { name: 'Department', selector: row => row.department },
        { name: 'Gender', selector: row => row.gender },

        {
            name: "Delete",
            cell: row => (
                <button onClick={() => DeleteStudent(row?.studentId)}>Delete</button>
            )
        },
        {
            name: "Update",
            cell: row => (
                <button onClick={() => Updatestudent(row)}>Update</button>
            )
        },
        {
            name: "Add Mark",
            cell: row => (
                <Button variant="primary" onClick={() => openMarkModal(row)}>Add Marks</Button>
            )
        },
        {
            name: "Show Marks",
            cell: row => (
                <Button variant="success" onClick={() => openShowMarksModal(row.studentId)}>
                    Show Marks
                </Button>
            )
        }
    ];

    return (
        <div>

            {/* STUDENT FORM */}
            <form onSubmit={Handlesubmit}>
                <input placeholder='studentId' name='studentId' onChange={Handlechange} value={addstudent.studentId} required />
                <input placeholder='name' name='name' onChange={Handlechange} value={addstudent.name} required />
                <input placeholder='rollno' name='rollno' onChange={Handlechange} value={addstudent.rollno} required />
                <input placeholder='year' name='year' onChange={Handlechange} value={addstudent.year} required />
                <input placeholder='department' name='department' onChange={Handlechange} value={addstudent.department} required />
                <input placeholder='gender' name='gender' onChange={Handlechange} value={addstudent.gender} required />

                <button type="submit">{type ? "Update" : "Add"}</button>
                <Link to="/StudentMarks"><button type="button">View all marks</button></Link>
            </form>

            {/* ADD MARKS MODAL */}
            <Modal show={show} onHide={handleClose}>
                <form onSubmit={addmark}>
                    <Modal.Header closeButton>
                        <Modal.Title>Add Marks for {selectedStudent?.name} ({selectedStudent?.studentId})</Modal.Title>
                    </Modal.Header>

                    <Modal.Body style={{ textAlign: 'center' }}>
                        <input name="subject1" placeholder='subject1' onChange={HandleMarksChange} /><br /><br />
                        <input name="subject2" placeholder='subject2' onChange={HandleMarksChange} /><br /><br />
                        <input name="subject3" placeholder='subject3' onChange={HandleMarksChange} />
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>Close</Button>
                        <Button variant="primary" type='submit'>Save Marks</Button>
                    </Modal.Footer>
                </form>
            </Modal>

            {/* SHOW MARKS MODAL */}
            <Modal show={showMarksModal} onHide={handleCloseMarks}>
                <Modal.Header closeButton>
                    <Modal.Title>Marks for {marksData?.name}</Modal.Title>
                </Modal.Header>

                <Modal.Body style={{ textAlign: 'center' }}>
                    <p><b>Subject 1:</b> {marksData?.subject1}</p>
                    <p><b>Subject 2:</b> {marksData?.subject2}</p>
                    <p><b>Subject 3:</b> {marksData?.subject3}</p>
                    <p><b>Total:</b> {marksData?.total}</p>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseMarks}>Close</Button>
                </Modal.Footer>
            </Modal>

            <DataTable columns={col} data={student} pagination highlightOnHover />
        </div>
    )
}

export default Studentdatamanagement;
