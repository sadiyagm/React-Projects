import React, { useEffect, useRef, useState } from 'react'

const DragAndDrop = ({ items, setItem, maxX, maxY }) => {
    //hooks
    const [input, setinput] = useState('')
    const noteRef = useRef([]);
    const [dragging, setDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

console.log(items)
    //func
    const handleInput = (e) => {
        setinput(e.target.value)

    }
    const handleAddNotes = () => {
        // Math.floor(Math.random() * 200)
        setItem([...items, { item: input, posx: Math.floor(Math.random() * 80), posy: Math.floor(Math.random() * 100) }])
        setinput('')
        console.log(items)
    }

    const handleMouseDown = (e, id) => {
        setDragging(true);
        setOffset({
            x: e.clientX - items[id].posx,
            y: e.clientY - items[id].posy,
        });
        document.body.style.userSelect = 'none';

    }
    const handleMove = (e, id) => {
        if (!dragging) return;
        // setPosition({
        //     x: e.clientX - offset.x,
        //     y: e.clientY - offset.y,
        // });

        // items[id].posx = (e.clientX - offset.x);
        // items[id].posy = (e.clientY - offset.y);
        // setItem([...items])
        const updatedItems = [...items];
        updatedItems[id] = {
          ...updatedItems[id],
          posx: e.clientX - offset.x,
          posy: e.clientY - offset.y,
        };
        setItem(updatedItems)

    };


    const handleMouseUp = () => {
        setDragging(false);
        document.body.style.userhandleMouseDownSelect = '';
    };
    console.log(items)

    useEffect(() => {
        if (dragging) {
            document.addEventListener('mousemove', handleMove);
            document.addEventListener('mouseup', handleMouseUp);
        } else {
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [dragging]);
    window.localStorage.setItem('notes',JSON.stringify(items))

    return (
        <>
            <div className='inputArea'>
                <input type="text" onChange={handleInput} value={input}></input>
                <button onClick={handleAddNotes}> Add Note</button>


            </div>
            <div className='Notes_main'>
                {
                    items.map((it, id) => {
                        return <div key={id} draggable="true" className='Notes' style={{ top: `${it.posy}%`, left: `${it.posx}%` }}
                            onMouseDown={(e) => { handleMouseDown(e, id) }} onMouseMove={(e) => { handleMove(e, id) }}
                        >
                            <p ref={(input) => (noteRef.current[id] = input)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="red" className="bi bi-pin-angle-fill" viewBox="0 0 16 16">
                                    <path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a6 6 0 0 1 .16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707s.512-1.22.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.688-.688 1.673-.767 2.375-.72a6 6 0 0 1 1.013.16l3.134-3.133a3 3 0 0 1-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 0 1 .353-.146" />
                                </svg>
                                {it.item}
                            </p>
                        </div>


                    })
                }

            </div>

        </>
    )

}

export default DragAndDrop;

