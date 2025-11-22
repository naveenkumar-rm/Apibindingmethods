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
            name: 'Created By',
            selector: row => row.createdBy,
        }
    ];


    return (
        <div>
            <DataTable
            columns={col}
            data={user}/>
        </div>
    )
}

export default ClientBinding
