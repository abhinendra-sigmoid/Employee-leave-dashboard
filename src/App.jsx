import { useState } from 'react'

 import SummaryCards from './components/SummaryCards';

import FilterButtons from './components/FilterButtons';

import LeaveForm from './components/LeaveForm';

import LeaveTable from './components/LeaveTable';

import './App.css'

const initialLeaves = [
  {
    id: 1,
    employeeName: "Rahul Sharma",
    startDate: "2026-02-10",
    endDate: "2026-02-12",
    reason: "Medical",
    status: "Approved"
  },
  {
    id: 2,
    employeeName: "Priya Singh",
    startDate: "2026-02-15",
    endDate: "2026-02-18",
    reason: "Vacation",
    status: "Pending"
  }
];



function App() {
  // leaves is an array of objects
  const [leaves, setLeaves] = useState(initialLeaves);

  const [filter, setFilter] = useState("All");

  const filteredLeaves =
  filter === "All"
    ? leaves
    : leaves.filter(l => l.status === filter);

  const deleteLeave = (id)=>{ 
    setLeaves(leaves.filter(l=> l.id !== id));

  }
  const addLeave= (newLeave)=>{
    setLeaves([...leaves,newLeave]);
  }
  return (
    <div className="container">
      <h1>Employee Leave Dashboard</h1>

      <SummaryCards leaves={leaves} />
      <FilterButtons setFilter={setFilter}/>
      <LeaveTable leaves={filteredLeaves} deleteLeave ={deleteLeave}/>
      <LeaveForm addLeave={addLeave}/>
    </div>
  )
}

export default App

