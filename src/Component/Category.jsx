import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Button } from 'react-bootstrap';
import DataTable from 'react-data-table-component';
import Swal from 'sweetalert2'

const Category = () => {
    const [cate, setCate] = useState([]);
    const [addcate, setAddcate] = useState({
        'category': "",
        'description': "",
        'createdBy': "",
    });
    function handleChange(e) {
        setAddcate({ ...addcate, [e.target.name]: e.target.value })
    }
    function handleSubmit(e) {
        e.preventDefault()

        if (edit) {
            axios.post('')
        }

        axios.post('http://208.109.34.247:8012/Category/InsertCategory', addcate)
            .then(res => {
                console.log(res.data);


                Swal.fire({
                    title: "Category Added",
                    icon: "success",
                    draggable: true
                });
                getcate();
                setAddcate({
                    category: "",
                    description: "",
                    createdBy: "",
                });
            })

    }

    function getcate() {
        axios.get('http://208.109.34.247:8012/Category/GetAllCategories')
            .then((s) => {
                setCate(s.data.categoryList);
            })
    }

    useEffect(() => {
        getcate()
    }, []);

    function del(a) {
        let da = {
            "categoryId": a.categoryId,
            "removedRemarks": "Deleted by admin",
            "createdBy": a.createdBy,
        }
        axios.post('http://208.109.34.247:8012/Category/RemoveCategory', da)
            .then(() => {
                Swal.fire({
                    title: "Delete successfully",
                    icon: "success",
                    draggable: true
                });

                getcate();

            });


    }


    let col = [
        {
            name: 'categoryId',
            selector: row => row.categoryId,
        },
        {
            name: 'category',
            selector: row => row.category,
        },
        {
            name: 'description',
            selector: row => row.description,
        },
        {
            name: 'createdBy',
            selector: row => row.createdBy,
        },
        {
            name: 'Delete',
            selector: row => <Button onClick={() => del(row)}>Delete</Button>,
        }
    ]
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input placeholder='category' name='category' value={addcate.category} onChange={handleChange} />
                <input placeholder='description' name='description' value={addcate.description} onChange={handleChange} />
                <input placeholder='createdBy' name='createdBy' value={addcate.createdBy} onChange={handleChange} />
                <Button type='submit'>ADD</Button>
            </form>
            <DataTable
                columns={col}
                data={cate}

                pagination
                selectableRows
                highlightOnHover
            />

        </div>
    )
}

export default Category
