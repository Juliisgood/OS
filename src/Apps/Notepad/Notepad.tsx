import { useState } from "react"
import useNotes from "./useNotes"
import type { Note } from "../../Database/db"
import Editor from "./Editor"
import './Notepad.css'
import template from "./templates"
import type { Template } from "./templates"


const Notepad = () => {

    const { notes, saveNote } = useNotes()

    const [opened, setOpened] = useState<Note | null>(null)

    const createNote = (template?: Template) => {
        setOpened({
            id: crypto.randomUUID(),
            title: template?.title || 'Untitled',
            text: template?.text ||'',
            blocks:structuredClone(template?.blocks)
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
            <h4 className="Notepad-Tem-Text">Start a new note</h4>
            <div className="Notepad-Templates">
                <button className="Notepad-Create" onClick={() => createNote()}>
                    <h1>+</h1>
                    <p>Start new note</p>
                </button>
                {template.map((tem) => (
                    <button className={`Notepad-Template-Card ${tem.id}`} key={tem.id} onClick={() => createNote(tem)}>
                        <h4 >{tem.title}</h4>
                    </button>
                ))}
            </div>


            <h4 className="Notepad-Card-Text">Recent notes</h4>
            <div className="Notepad-Cards">
                {notes.map((note) => (
                    <button className="Notepad-Card" key={note.id} onClick={() => setOpened(note)}>
                        <h4>{note.title.slice(0, 50)}</h4>
                        <p>{note.text.slice(0, 100)}</p>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Notepad