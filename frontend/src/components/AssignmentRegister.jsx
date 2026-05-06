import React, { useState } from 'react';
import { registerUser } from '../api';

const AssignmentRegister = () => {
    const [formData, setFormData] = useState({
        name: '',
        regNo: '',
        marks: '',
        address: '',
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validate = () => {
        let tempErrors = {};
        
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.regNo) tempErrors.regNo = "Registration Number is required";
        if (!formData.address) tempErrors.address = "Address is required";

        if (isNaN(formData.marks) || formData.marks === '') {
            tempErrors.marks = "Marks must be a numeric value";
        }

        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(formData.email)) {
            tempErrors.email = "Invalid email format";
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(formData.password)) {
            tempErrors.password = "Must include Uppercase, Lowercase, Number, and Special Char";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            console.log("Form Data Submitted:", formData);
            
            try {
                await registerUser(formData);
                alert("Registration Successful!");
                
                setFormData({
                    name: '', regNo: '', marks: '', address: '', email: '', password: ''
                });
            } catch (err) {
                console.error("Backend Error:", err);
            }
        }
    };

    return (
        <div className="form-container">
            <h2>User Registration</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
                {errors.name && <p className="error">{errors.name}</p>}

                <input name="regNo" placeholder="Reg No" value={formData.regNo} onChange={handleChange} />
                {errors.regNo && <p className="error">{errors.regNo}</p>}

                <input name="marks" placeholder="Marks" value={formData.marks} onChange={handleChange} />
                {errors.marks && <p className="error">{errors.marks}</p>}

                <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
                {errors.address && <p className="error">{errors.address}</p>}

                <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                {errors.email && <p className="error">{errors.email}</p>}

                <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
                {errors.password && <p className="error">{errors.password}</p>}

                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default AssignmentRegister;