import Dexie from "dexie";
import type { EntityTable } from "dexie";
import type { Block } from "@blocknote/core";
import type { PartialBlock } from "@blocknote/core";


export type Note = {
    id:string
    title:string
    text:string
    blocks?:PartialBlock[]
}


const db = new Dexie('webOS') as Dexie & {
    notes: EntityTable<Note, 'id'>
}

db.version(1).stores({
    notes:'id'
})

export default db