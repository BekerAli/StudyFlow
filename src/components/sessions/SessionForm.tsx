import { useState , type FormEvent , type ChangeEvent } from "react";
import '../styles/SessionForm.css'

interface SessionFormProps {
  onAddSession : (title : string)=> void
}


export default function SessionForm( { onAddSession } : SessionFormProps){
  const [topics , setTopics] = useState('')
  const [errors , setErrors] = useState('')

  const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()

    const trimmedTopic = topics.trim()
    
    if(!trimmedTopic){
      setErrors('Please Full Fill the requirment')
      return
    }

    onAddSession(trimmedTopic)

    setTopics('')
    setErrors('')
  }

  const handleInputChange = (e:ChangeEvent<HTMLInputElement>)=>{
    setTopics(e.target.value)
    if(errors) setErrors('')
  }
  return (
    <section className="formContainer">
      <form onSubmit={handleSubmit}>
        <label htmlFor="title-topic">Add a Study Topic</label>
        <input
          type="text"
          value={topics}
          placeholder="Enter a study topic..."
          name="topic"
          onChange={handleInputChange}
        />
        <button type="submit">
          <span>＋</span> Add Session
        </button>

        {errors && (<p><span>!</span> {errors}</p>)}
      </form>
    </section>
  );
}
