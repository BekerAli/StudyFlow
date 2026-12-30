import SessionItem from "./SessionItem";
import type { Session } from "../../types/session";


interface SessionListProps{
    sessions : Session[],
    onToggleBtn : (id:number)=>void
}

export default function SessionList( { sessions , onToggleBtn} : SessionListProps){
    return (
        <div>
            {sessions.length === 0 ? (<p>No Sections Match</p>) :
            (sessions.map((session)=>{
                return <SessionItem
                    key={session.id}
                    session={session}
                    onToggleBtn={onToggleBtn}
                />
            }))
        }
        </div>
    )
}   
