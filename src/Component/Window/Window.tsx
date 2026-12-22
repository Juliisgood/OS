import { useState } from 'react'
import './Window.css'


const Window = ({title, childern, close, minimize, minimized}) => {

    const [maximized, setMaximized] = useState(false)

    return(
        <div style={{display:minimized ? 'none' : undefined}} className={`Window ${maximized ? 'Maximized' : ''}`}>
            <div className='Window-Header'>
                <p>{title}</p>

                <div className='Window-Header-Buttons'>
                    <button onClick={minimize}>-</button>
                    <button onClick={() => setMaximized(!maximized)}>{maximized ? 'O': 'o'}</button>
                    <button onClick={close}>X</button>
                </div>
            </div>
            <div className='WindowContent'></div>
        </div>
    )
}

export default Window