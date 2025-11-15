import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KPICard from '../components/KPICard';
import Table from '../components/Table';
import Chart from '../components/Chart';
import { supabase } from '../services/supabaseClient';

interface Patient {
  id: number;
  name: string;
  status: string;
}

const Dashboard: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    const fetchPatients = async () => {
      const { data, error } = await supabase.from('patients').select('*');
      if (error) console.error('Error fetching patients:', error);
      else setPatients(data);
    };
    fetchPatients();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="p-4 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <KPICard title="Patients Today" value={patients.length} />
          <KPICard title="Appointments" value={14} />
          <KPICard title="Pending Tasks" value={5} />
        </div>
        <div className="mb-6">
          <Chart labels={['Mon','Tue','Wed','Thu','Fri']} data={[5,8,6,9,4]} />
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">Patient List</h2>
          <Table data={patients} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
