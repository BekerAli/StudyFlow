interface HeaderBarProps{
    pendingCount : number,
    totalCount : number
}


export default function HeaderBar({pendingCount , totalCount} : HeaderBarProps){
    return (
      <header>
        <div>
          <h1>GORP Study Tracker</h1>
          <p>Study Session Tracker</p>
        </div>

        <div>
          {pendingCount} Pending / {totalCount} Total
        </div>
      </header>
    );
}
