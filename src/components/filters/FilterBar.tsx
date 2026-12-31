import type { SessionFilter } from "../../types/session";
import '../styles/FilterBar.css'

interface FilterBarProps {
    activeFilter : SessionFilter,
    onFilterChange : (filter : SessionFilter) => void
}

const filters : SessionFilter[] = ['All' , 'Pending' , 'Done']

export default function ({ activeFilter , onFilterChange} : FilterBarProps){
    return(
        <nav>
            {filters.map((filter)=>{
                return <button type="button" key={filter} onClick={()=>onFilterChange(filter)} className={`filter-button ${activeFilter === filter ? 'active' : "" }`}>
                    <span>
                        {filter === "All" ? "▦" : filter === "Pending" ? "◷" : "✓"}
                    </span>
                    {filter}
                </button>
            })}
        </nav>
    )
}