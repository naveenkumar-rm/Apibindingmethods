import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import axios from 'axios';
import Swal from 'sweetalert2';

const StudentMarks = () => {
    const [Studentmark, setStudentmark] = useState([]);

    function getStudentmark() {
        axios.get('http://92.205.109.210:8051/api/getallmark')
            .then((res) => {
                setStudentmark(res.data.data);
            })
            .catch((err) => console.log(err));
    }

    function DeleteStudentmark(studentId) {
        axios.post(`http://92.205.109.210:8051/api/removemark/${studentId}`)
            .then(() => {
                Swal.fire({ title: "Student Deleted", icon: "success" });
                getStudentmark();
            })
            .catch((err) => console.log(err));
    }

    useEffect(() => {
        getStudentmark();
    }, []);

    const col = [
         { name: 'Name', selector: row => row.name },
        {
            name: 'studentId',
            selector: row => row.studentId,
        },
        {
            name: 'subject1',
            selector: row => row.subject1,
        },
        {
            name: 'subject2',
            selector: row => row.subject2,
        },
        {
            name: 'subject3',
            selector: row => row.subject3,
        },{
              name: 'Total mark',
            selector: row => row.subject3+row.subject2+row.subject1,
        },
        {
            name: "Delete",
            cell: row => (
                <button onClick={() => DeleteStudentmark(row.studentId)}>
                    Delete
                </button>
            )
        }
    ];

    return (
        <div>
            <DataTable
                columns={col}
                data={Studentmark}
            />
        </div>
    );
}

export default StudentMarks;
