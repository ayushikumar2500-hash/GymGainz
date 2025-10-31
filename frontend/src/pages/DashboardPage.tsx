import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProgressTracker from '../components/ProgressTracker';
import SplitForm from '../components/SplitForm';

const DashboardPage: React.FC = () => {
    const [refresh, setRefresh] = useState(0);
    const [splits, setSplits] = useState<{ id: number; name: string }[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/splits')
          .then(res => res.json())
          .then(data => setSplits(data));
    }, [refresh]);

    const handleSplitAdded = () => setRefresh(r => r + 1);

    return (
        <div>
            <h1>Dashboard</h1>
            <Link to="/">Go to Home</Link>
            <SplitForm onSplitAdded={handleSplitAdded} />
            <ProgressTracker splitId={splits.length > 0 ? splits[0].id : 0} key={refresh} />
        </div>
    );
};

export default DashboardPage;