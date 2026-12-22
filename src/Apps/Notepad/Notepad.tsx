import { useState } from "react"
import useNotes from "./useNotes"
import type { Note } from "../../Database/db"
import Editor from "./Editor"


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
                <button onClick={() => setOpened(null)}>Back</button>
                <input type="text" value={opened.title} onChange={e => updateNote({
                    ...opened,
                    title: e.target.value
                })} />

                <Editor key={opened.id} note={opened} onChange={(blocks, text) => updateNote({...opened, blocks, text})} />
            </div>
        )
    }

    return (
        <div className="Notepad">
            <button onClick={createNote}>+ create note</button>
            <p>Your Notes</p>
            {notes.map((note) => (
                <button key={note.id} onClick={() => setOpened(note)}>{note.title}</button>
            ))}
        </div>
    )
}

export default Notepad