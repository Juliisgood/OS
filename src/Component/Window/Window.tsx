import { useState, type ReactNode } from 'react'
import './Window.css'
import useDrag from './useDrag'

type WindowProps = {
    title:string
    children: ReactNode
    close: () => void
    minimized: boolean
    minimize: () => void
    height?: number
    width?: number

}

const Window = ({ title, children, close, minimize, minimized, height, width }: WindowProps) => {

    const [maximized, setMaximized] = useState(false)

    const { postion, startDrag, moveDrag, stopDrag } = useDrag(maximized)

    return (
        <div style={{
            display: minimized ? 'none' : undefined,
            top: maximized ? undefined : postion.y,
            left:maximized ?undefined : postion.x,
            height:height,
            width:width
        }}
            className={`Window ${maximized ? 'Maximized' : ''}`}>
            <div className='Window-Header' onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onLostPointerCapture={stopDrag}>
                <p>{title}</p>

                <div className='Window-Header-Buttons'>
                    <button className='Window-Header-Buttons-Minimize' onClick={minimize}>-</button>
                    <button className='Window-Header-Buttons-Maximize' onClick={() => setMaximized(!maximized)}>{maximized ? 'O' : 'o'}</button>
                    <button className='Window-Header-Buttons-Close' onClick={close}>X</button>
                </div>
            </div>
            <div className='WindowContent'>{children}</div>
        </div>
    )
}



export default Window