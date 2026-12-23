import type { PartialBlock } from "@blocknote/core"


export type Template = {
    id:string
    title: string
    text: string
    blocks?:PartialBlock[]
}

const template: Template[] = [
    {
        id:'Notepad-Template-Card-1',
        title: "To Do List",
        text:'Task for today',
        blocks:[
            {type: 'paragraph', content: 'Today'},
            {type: 'checkListItem', content: 'First task'},
            {type: 'checkListItem', content:'Second task'},
            {type:'checkListItem', content:'Third task'}
        ]
    },

    {
        id:'Notepad-Template-Card-2',
        title:"Bucket List",
        text:'Thing i want to do',
        blocks:[
            {type:'heading', content:"My Goal"},
            {type: 'checkListItem', content:'Visit a new country'},
            {type:'checkListItem', content:'Learn a new skill'},
            {type:"checkListItem", content:'Build somting amazing'}
        ]
    },

    {
        id:'Notepad-Template-Card-3',
        title:"Study Notes",
        text:'Subject, key concept and quation',
        blocks:[
            {type:'heading', content:'Subject'},
            {type: 'paragraph', content:'Write about the topic here'},
            {type:'heading', content:'Key concept'},
            {type:'bulletListItem', content:'First concept'},
            {type:'heading', content:'qustion'},
            {type:'paragraph', content:''}
        ]
    },

    {
        id:'Notepad-Template-Card-4',
        title:'Daily Journal',
        text:'About about you day',
        blocks:[
            {type:'heading', content:'Today'},
            {type:'paragraph', content:''},
            {type:'heading', content:'What i learn today'},
            {type:'paragraph', content:''},
            {type:'heading', content:'Tommrrow'},
            {type:'paragraph', content:''},
        ]
    },

    {
        id:'Notepad-Template-Card-5',
        title:'Project plan',
        text:'Plan your next project',
        blocks:[
            {type:'heading', content:'Project idea'},
            {type:'paragraph', content:''},
            {type:'heading', content:'Goals'},
            {type:'bulletListItem', content:'Main goal'},
            {type:'heading', content:'Task'},
            {type:'checkListItem', content:'Start the project'},
            {type:'checkListItem', content:'Build the first verision'}
        ]
    },

    {
        id:'Notepad-Template-Card-6',
        title:'Weekly Planner',
        text:'Plan your week',
        blocks:[
            {type:'heading', content:'Monday'},
            {type:'checkListItem', content:''},
            {type:'heading', content:'Tuesday'},
            {type:'checkListItem', content:''},
            {type:'heading', content:'Wednesday'},
            {type:'checkListItem', content:''},
            {type:'heading', content:'Thursday'},
            {type:'checkListItem', content:''},
            {type:'heading', content:'Friday'},
            {type:'checkListItem', content:''},
            {type:'heading', content:'Weekedn'},
            {type:'checkListItem', content:''},
            
        ]
    }
]


export default template