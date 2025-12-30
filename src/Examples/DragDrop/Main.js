import React, { useEffect, useState } from 'react'
import './app.css'
import DragAndDrop from './DragAndDrop'


export default function Main() {
    const [items, setItems] = useState(JSON.parse(window.localStorage.getItem('notes')) || [])
    window.localStorage.setItem('notes', JSON.stringify(items))
    const maxX = window.innerWidth;
    const maxY = window.innerHeight;

    return (
        <DragAndDrop items={items} setItem={setItems} maxX={maxX} maxY={maxY} />
    )
}
