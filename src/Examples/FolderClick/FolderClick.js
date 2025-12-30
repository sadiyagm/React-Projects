import React, { useState, useRef, useEffect, createContext, useReducer, useMemo, useCallback, useContext } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";

import data from "./data.json"

export default function FolderClick() {
    const folder =
    {
        root: {
            id: "root",
            name: "root",
            type: "folder",
            parentId: null
        },
        folder1: {
            id: "folder1",
            name: "folder1",
            type: "folder",
            parentId: "root"
        },
        folder2: {
            id: "folder2",
            name: "folder2",
            type: "folder",
            parentId: "root"
        },
        folder3: {
            id: "folder3",
            name: "folder3",
            type: "folder",
            parentId: "folder1"
        },
        folder4: {
            id: "folder4",
            name: "folder4",
            type: "folder",
            parentId: "folder2"
        },
        file1: {
            id: "file1",
            name: "file1",
            type: "file",
            parentId: "folder1"
        },
        file2: {
            id: "file2",
            name: "file2",
            type: "file",
            parentId: "folder1"
        },
    }
    console.log(Object.values(folder))

    const [activeItem, setAtiveItem] = useState(null)

    const folderTorender = useMemo(() => {
        return Object.values(folder).filter(e => e.parentId == activeItem)
    }, [activeItem, folder])

    const handleClick = (id) => {
        // console.log(id)
        setAtiveItem(id)
    }
    return (
        <>
            {
                folderTorender.map((cv, id) => {
                    return <div onClick={(e) => handleClick(cv.id)}>{cv.name}</div>
                })
            }


        </>
    )
}
