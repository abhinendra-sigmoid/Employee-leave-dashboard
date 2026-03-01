function SummaryCards ({leaves}){
    const total = leaves.length;
    const approved= leaves.filter(l => l.status==="Approved").length;
    const rejected= leaves.filter(l => l.status==="Rejected").length;
    const pending= leaves.filter(l => l.status==="Pending").length;
    return (
        <div className="cards">
            <div className="card">Total : {total}</div>
            <div className="card">Approved : {approved}</div>
            <div className="card">Pending : {pending}</div>
            <div className="card">Rejected : {rejected}</div>
        </div>
    )
}
export default SummaryCards;
