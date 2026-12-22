import { useState } from "react"
import useNotes from "./useNotes"
import type { Note } from "../../Database/db"
import Editor from "./Editor"

import './Notepad.css'

const Notepad = () => {

    const { notes, saveNote } = useNotes()

    const [opened, setOpened] = useState<Note | null>(null)

    const createNote = () => {
        setOpened({
            id: crypto.randomUUID(),
            title: 'Untitled',
            text: '',
        })
    }



    const updateNote = (note: Note) => {
        setOpened(note)
        saveNote(note)
    }

    if (opened) {
        return (
            <div className="Notepad-Editor">
                <div className="Notepad-Editor-Header">
                    <button className="Notepad-Editor-Header-Button" onClick={() => setOpened(null)}>Back</button>
                    <input className="Notepad-Editor-Header-Input" type="text" value={opened.title} onChange={e => updateNote({
                        ...opened,
                        title: e.target.value
                    })} />
                </div>
                <Editor key={opened.id} note={opened} onChange={(blocks, text) => updateNote({ ...opened, blocks, text })} />
            </div>
        )
    }


    return (
        <div className="Notepad">
            <button className="Notepad-Create" onClick={createNote}>+ create note</button>
            <p>Your Notes</p>

            <div className="Notepad-Cards">
                {notes.map((note) => (
                    <button className="Notepad-Card" key={note.id} onClick={() => setOpened(note)}>
                        <h4>{note.title}</h4>
                        <p>{note.text}</p>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Notepad