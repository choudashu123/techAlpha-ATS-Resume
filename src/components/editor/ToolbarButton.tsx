"use client"

import { ReactNode } from "react"
import classNames from "classnames"

type Props = {
  onClick: () => void,
  active?: boolean,
  children: ReactNode;
}

export default function ToolbarButton({ onClick, active, children }: Props){
  return(
    <button
      onMouseDown={ (e) => {
        e.preventDefault()
        onClick()
      }}
      className={classNames("p-2 hover:bg-gray-200", active && "bg-gray-300")}
      >{children}
    </button>
  )
}  