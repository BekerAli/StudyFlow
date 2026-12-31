import type { ReactNode } from "react";

import '../styles/SessionBox.css'

interface SessionBoxProps {
    children : ReactNode
}

export default function SessionBox({ children }:SessionBoxProps){
    return (
      <section>
        <h2>
          <span>☷</span> Study Sessions
        </h2>
        {children}
      </section>
    );
}