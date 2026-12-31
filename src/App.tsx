import { useState , useEffect } from "react";
import HeaderBar from "./components/layout/HeaderBar"
import SessionForm from "./components/sessions/SessionForm";
import SessionBox from "./components/sessions/SessionBox";
import SessionList from "./components/sessions/SessionList";

import FilterBar from "./components/filters/FilterBar";

import type { Session , SessionFilter } from "./types/session";

import './App.css'

export default function App(){
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: 1,
      title: "Learning React",
      done: false,
    },
    {
      id: 2,
      title: "Practicing TypeScript",
      done: true,
    },
    {
      id: 3,
      title: "Learning Node.js",
      done: false,
    },
    {
      id: 4,
      title: "Building a project",
      done: true,
    },
    {
      id: 5,
      title: "Practicing CSS",
      done: false,
    },
  ]);
  const [filters , setFilters] = useState<SessionFilter>('All')
  const pendingCount = sessions.filter((session)=> !session.done).length
  const totalCount = sessions.length

  useEffect(()=>{
    document.title = `GORP Study Tracker ${pendingCount} pending`
  } , [pendingCount])
  useEffect(() => {
    console.log("Study Tracker Mounted");

    return () => {
      console.log("Study Tracker Unmounted");
    };
  }, []);

  const handleAddSession = (title:string)=>{
    const newData = {
      id : Date.now(),
      title,
      done:false
    }

    setSessions(prevData =>[...prevData , newData])
  }

  const handleBtn = (id:number)=>{
    setSessions(prevData=>
      prevData.map((session)=>{
        return session.id === id ? ({...session , done : !session.done}) : session
    }))
  }

  const filteredSession = sessions.filter((session => {
    if(filters === 'Pending') return !session.done
    if(filters === 'Done') return session.done
    return true
  }))
  return<>
    <main>
      <HeaderBar pendingCount={pendingCount} totalCount={totalCount}/>
      <SessionForm onAddSession={handleAddSession}/>
      <FilterBar activeFilter={filters} onFilterChange={setFilters}/>
      <SessionBox>
        <SessionList sessions={filteredSession} onToggleBtn={handleBtn}/>
      </SessionBox>
    </main>
  </>
}
