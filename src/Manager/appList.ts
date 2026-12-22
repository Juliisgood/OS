import notepadLogo from '../assets/navbar/Notepad_Win11.svg'
import Notepad from '../Apps/Notepad/Notepad'
import CalLogo from '../assets/navbar/9177976.png'

const appList = [
    {
        name:"Notepad",
        icon: notepadLogo,
        component: Notepad
    },

    {
        name:'Calculator',
        icons: CalLogo,
        component: Notepad
    }
]

export default appList