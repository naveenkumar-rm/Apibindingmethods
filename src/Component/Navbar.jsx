import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{ 
            display: 'flex', 
            gap: '20px', 
            padding: '10px', 
            background: '#f4f4f4' 
        }}>
            <Link to="/ClientBinding">Client Binding</Link>
            <Link to="/Employeebinding">Employee Binding</Link>
            <Link to="/Category">Category</Link>
            <Link to="/Studentdatamanagement">Student Data Management</Link>
        </nav>
    );
};

export default Navbar;
