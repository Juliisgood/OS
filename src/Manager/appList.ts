import notepadLogo from '../assets/navbar/Notepad_Win11.svg'
import Notepad from '../Apps/Notepad/Notepad'
// import CalLogo from '../assets/navbar/9177976.png'
import calculatorIcons from '../assets/navbar/9177976.png'
import Calculator from '../Apps/Calculator/Calculator'

const appList = [
    {
        name:"Notepad",
        icon: notepadLogo,
        component: Notepad,
        height:650,
        width:1080
    },

    {
        name:'Calculator',
        icon: calculatorIcons,
        component: Calculator,
        height:650,
        width:400
    }
]

export default appList