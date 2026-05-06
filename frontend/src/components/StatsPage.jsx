import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StatsPage = () => {
    const [stats, setStats] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/auth/stats')
            .then(res => setStats(res.data))
            .catch(err => console.log(err));
    }, []);

    const getRangeLabel = (id) => {
        if (id === 0) return "0 - 40";
        if (id === 41) return "41 - 70";
        if (id === 71) return "71 - 100";
        return "Other";
    };

    return (
        <div className="stats-container">
            <h2 className="form-title">Student Analytics</h2>
            {stats.map(group => (
                <div key={group._id} className="stats-group">
                    <h3>Marks Range: {getRangeLabel(group._id)}</h3>
                    <p>Total Students: {group.studentCount}</p>
                    <div className="stats-list">
                        {group.students.map((s, i) => (
                            <div key={i} className="stats-item">
                                <span>{s.name}</span>
                                <strong>{s.marks}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StatsPage;