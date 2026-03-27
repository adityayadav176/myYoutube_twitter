import React from 'react'
import "../css/navbar.css"

export default function navbar() {
  return (
    <>
    <nav className="nav">

      {/* CENTER SEARCH BAR */}
      <div className="search-container">
        <input type="text" placeholder="Search videos..." />
        <i className="fa-solid fa-magnifying-glass"></i>
      </div>

      {/* RIGHT ICONS */}
      <div className="nav-right"> 
        <i className="fa-regular fa-user"></i>
        <i class="fa-solid fa-ellipsis-vertical"></i>
      </div>
</nav>
    </>
  )
}
