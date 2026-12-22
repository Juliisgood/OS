import { useState } from 'react'
import './Notepad.css'
import { title } from 'node:process'

type Note = {
    title: string
    text: string
}

const Notepad = () => {

    const [notes, setNotes] = useState<Note[]>([])
    const [opened, setOpened] = useState<number | null>(null)

    const createNote = (title: string, text: string) => {
        // setNotes([...notes, {title, text}])1
        setOpened(notes.length)
    }

    const updateNote = (title:string, text:string) => {
        setNotes(notes.map((note, index) => 
            index === opened ? {title, text} : note
        ))
    }

    if(opened !== null) {
        
    }

    return (
        <textarea className="Notepad" placeholder="Start writing" />
    )
}



export default Notepad