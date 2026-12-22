import './Taskbar.css'
import notepadLogo from '../../assets/navbar/Notepad_Win11.svg'
import window11Logo from '../../assets/navbar/Windows_11_icon.png'

type TaskBarProps = {
    openApp: (name: string) => void
}

const TaskBar = ({openApp}: TaskBarProps) => {
    return(
        <div className="Taskbar">
            <img src={window11Logo} alt="" height={40} />
            <input type="text" placeholder='Search anything' />
            <img src={notepadLogo} alt="" height={40} onClick={() => openApp('Notepad')} />
        </div>
    )
}



export default TaskBar