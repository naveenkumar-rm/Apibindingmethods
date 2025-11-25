import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react'
import DataTable from 'react-data-table-component';

const ClientBinding = () => {
    const [user, setUser] = useState([]);
    const [adduser,setAdduser] =useState({

    })
    function getclient() {
        axios.get('http://208.109.34.247:8012/Client/GetAllClientDetails')
            .then((r) => {
                setUser(r.data.clientList);
            })
    }


    useEffect(() => {
        getclient()
    }, []);

    function Handlechange(e){
    setAdduser({...adduser,[e.target.name]:e.target.value})
}   

function handleSubmit(e){
    e.preventDefault()
    

    axios.post("http://208.109.34.247:8012/Client/InsertClient",adduser)
    .then(res => {
        console.log(res.data);
        getclient()})

    alert("data saved")
}

    let col = [
        {
            name: 'Client ID',
            selector: row => row.clientId,
        },
        {
            name: 'Client Name',
            selector: row => row.clientName,
        },
        {
            name: 'Phone',
            selector: row => row.phone,
        },
        {
            name: 'Address',
            selector: row => row.address,
        },
        {
            name: 'GST',
            selector: row => row.gst,
        },
        {
            name: 'Website',
            selector: row => row.website,
        },
        {
            name: 'Email',
            selector: row => row.email,
        },
        {
            name: 'Contact Person',
            selector: row => row.contactPerson,
        },
        {
            name: 'Phone Number',
            selector: row => row.phoneNumber,
        },
        {
            name: 'RemovedOn',
            selector: row => row.removedOn,
        }, {
            name: 'removedRemarks', 
            selector: row => row.removedRemarks,
        }, {
            name: 'Created By',
            selector: row => row.createdBy,
        }
    ];


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type='text' placeholder='clientName' name='clientName' onChange={Handlechange}/>
                <input type='text' placeholder='phone' name='phone' onChange={Handlechange}/>
                <input type='text' placeholder='address' name='address' onChange={Handlechange}/>
                <input type='text' placeholder='gst' name='gst' onChange={Handlechange}/>
                <input type='text' placeholder='website' name='website' onChange={Handlechange}/>
                <input type='text' placeholder='email' name='email' onChange={Handlechange}/>
                <input type='text' placeholder='contactPerson'name='contactPerson' onChange={Handlechange}/>
                <input type='text' placeholder='phoneNumber' name='phoneNumber' onChange={Handlechange}/>
                <input type='text' placeholder='removedOn' name='removedOn' onChange={Handlechange}/>
                <input type='text' placeholder='removedRemarks' name='removedRemarks' onChange={Handlechange}/>
                <input type='text' placeholder='createdBy' name='createdBy' nChange={Handlechange}/>
                <button>Summit</button>
            </form>
            <DataTable
            columns={col}
            data={user}/>
        </div>
    )
}

export default ClientBinding
