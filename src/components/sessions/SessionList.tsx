import SessionItem from "./SessionItem";
import type { Session } from "../../types/session";
import '../styles/SessionList.css'

interface SessionListProps{
    sessions : Session[],
    onToggleBtn : (id:number)=>void
}

export default function SessionList( { sessions , onToggleBtn} : SessionListProps){
    return (
      <div className="sessionList">
        {sessions.length === 0 ? (
          <p className="emptyMessage">No Sections Match</p>
        ) : (
          sessions.map((session) => {
            return (
              <SessionItem
                key={session.id}
                session={session}
                onToggleBtn={onToggleBtn}
              />
            );
          })
        )}
      </div>
    );
}   
