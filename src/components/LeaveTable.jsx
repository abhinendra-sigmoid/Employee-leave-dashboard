function LeaveTable({leaves, deleteLeave}){

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    leaves.map(leave =>(
                        <tr key={leave.id}>
                            <td>{leave.employeeName}</td>
                            <td>{leave.startDate}</td>
                            <td>{leave.endDate}</td>
                            <td>{leave.reason}</td>
                            <td>{leave.status}</td>
                            <td>
                                <button onClick={()=>deleteLeave(leave.id)}>Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )

}
export default LeaveTable;

