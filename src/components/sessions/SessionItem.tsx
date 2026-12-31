import type { Session } from "../../types/session";
import '../styles/SessionItem.css'

interface SessionItemProps {
  session : Session,
  onToggleBtn : ( id : number ) => void
}

export default function SessionItem( { session , onToggleBtn} : SessionItemProps){
  return (
    <article>
      <div className={`Session-icon ${session.done ? "done-icon" : ""}`}>
        {session.done ? "✓" : "⌘"}
      </div>

      <p className={session.done ? "session-title-completed" : "session-title"}>
        {session.title}
      </p>

      <span className={`status-badge ${session.done ? 'done' : 'pending'}`}>
        {session.done ? 'Done' : 'Pending'}
      </span>

      <button type="button" className={`toggle-button ${session.done ? 'marked-pending' : 'marked-done'}`} onClick={()=>onToggleBtn(session.id)}>
        {session.done ? 'Mark-Pending' : 'Mark-Done'}
      </button>
    </article>
  );
}
