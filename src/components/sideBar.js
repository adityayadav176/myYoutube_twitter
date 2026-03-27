import React from 'react'
import "../css/sidebar.css"

export default function sideBar() {
  return (
    <>
      <div className="sidebar">

        <div className="sidebar-icon">
          <i className="fa-solid fa-bars hamburger"></i>
        </div>

        <div className="sidebar-icon active">
          <i className="fa-solid fa-house"></i>
        </div>

        <div className="sidebar-icon">
          <i className="fa-solid fa-chart-line"></i>
        </div>

        <div className="sidebar-icon">
          <i className="fa-solid fa-video"></i>
        </div>

        <div className="sidebar-icon">
          <i className="fa-solid fa-clock"></i>
        </div>

        <div className="sidebar-icon">
          <i className="fa-regular fa-thumbs-up"></i>
        </div>

        <div className="sidebar-icon">
          <i className="fa-solid fa-list"></i>
        </div>

      </div>
    </>
  )
}
