import { useLiveQuery } from "dexie-react-hooks"
import db from "../../Database/db"
import type { Note } from "../../Database/db"


const useNotes = () => {
    const notes = useLiveQuery(() => db.notes.toArray()) || []

    const saveNote = async (note: Note) => {
        await db.notes.put(note)
    }

    return {notes, saveNote}
}

export default useNotes