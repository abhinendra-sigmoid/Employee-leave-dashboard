function FilterButtons({setFilter}){
    return (
        <div>
            <button onClick={()=> setFilter("All")}>All</button>
            <button onClick={()=> setFilter("Approved")}>Approved</button>
            <button onClick={()=> setFilter("Rejected")}>Rejected</button>
            <button onClick={()=> setFilter("Pending")}>Pending</button>
        </div>
    )
}
export default FilterButtons;


