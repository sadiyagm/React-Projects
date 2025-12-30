import { useState } from "react"


export default function Setting({ data, setdata }) {
  //1.hooks
  const { theme } = data
  const handlechange = (e) => {
    setdata((prev) => ({ ...prev, theme: e.target.name }))
  }
  //2.func
  //3.returm
  return (
    <div className="s_theme">
      <label><input type="radio" name="dark" checked={theme == "dark"} onChange={handlechange}></input>Dark</label>
      <label><input type="radio" name="light" checked={theme == "light"} onChange={handlechange}></input>Light</label>
    </div>
  )
}