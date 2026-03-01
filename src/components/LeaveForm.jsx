import { useState } from "react";

function LeaveForm({addLeave}){
    const [form,setForm]=useState(
        {
            employeeName:"",
            startDate:"",
            endDate:"",
            reason:""
        });

        const handleChange=(e)=>{
            setForm({...form,[e.target.name]:e.target.value });
        };

        const handleSubmit=(e)=>{
            e.preventDefault();

            if(!form.employeeName || !form.startDate || !form.endDate || !form.reason){
                alert("All fields required");
                return;
            }

            if(form.endDate<form.startDate){
                alert("End Date must be after Start Date");
                return;
            }

            addLeave({
                ...form,
                id: Date.now(),
                status:"Pending"
            });

            setForm({
                employeeName:"",
                startDate:"",
                endDate:"",
                reason:""
            });
        };
        return(
            <form onSubmit={handleSubmit}>
                <input name="employeeName" placeholder="Name" value={form.employeeName} onChange={handleChange} />
                <input type="date"  name="startDate" value={form.startDate} onChange={handleChange}/>
                <input type="date" name="endDate" value={form.endDate} onChange={handleChange} />
                <input name="reason" placeholder="Reason" value={form.reason} onChange={handleChange} />
                <button type="submit">Add Leave</button>
            </form>
        );
}
export default LeaveForm;


