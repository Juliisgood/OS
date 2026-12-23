import { useRef, useState } from "react"



const useDrag = (maximized: boolean) => {
    const [postion, setPostion] = useState({x: 200, y: 150})
    const dragging = useRef(false)
    const offset = useRef({x: 0, y:0})

    const startDrag = (event: any) => {
        if(maximized) return
        if((event.target).closest('button')) return

        dragging.current = true

        offset.current = {
            x: event.clientX - postion.x,
            y: event.clientY - postion.y
        }

        event.currentTarget.setPointerCapture(event.pointerId)

    }

    

    const moveDrag = (event: any) => {
        if(!dragging.current) return

        setPostion({
            x:event.clientX - offset.current.x,
            y:event.clientY - offset.current.y
        })
    }

    const stopDrag = () => {
        dragging.current = false
    }

    return {postion, startDrag, moveDrag, stopDrag}

}

export default useDrag