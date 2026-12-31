import '../styles/HeaderBar.css'

interface HeaderBarProps{
    pendingCount : number,
    totalCount : number
}


export default function HeaderBar({pendingCount , totalCount} : HeaderBarProps){
    return (
      <header>
        <div className='title'>
          <h1>GORP Study Tracker</h1>
          <p>Study Session Tracker</p>
        </div>

        <div className='content'>
          {pendingCount} Pending / {totalCount} Total
        </div>
      </header>
    );
}
