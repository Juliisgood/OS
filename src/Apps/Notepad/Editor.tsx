import { useCreateBlockNote } from "@blocknote/react"
import { BlockNoteView } from "@blocknote/mantine"
import type {Block} from '@blocknote/core'
import type { Note } from "../../Database/db"
import './Notepad.css'

import '@blocknote/core/fonts/inter.css'
import '@blocknote/mantine/style.css'

type EditorProps = {
    note: Note
    onChange: (blocks: Block[], text: string) => void
}

1
const Editor = ({note, onChange}: EditorProps) => {

    const editor = useCreateBlockNote({
        initialContent:note.blocks || note.text.split('\n').map(line => ({
            type:'paragraph' as const,
            content: line
        })) 
    })

    return(
        <BlockNoteView editor={editor} className="Editor" theme='light' onChange={() => onChange(editor.document, editor.blocksToMarkdownLossy())} />
    )
}

export default Editor