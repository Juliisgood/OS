import TaskBar from "./Component/TaskBar/Taskbar"
import Wallpaper from "./Component/Wallpaper/Wallpaper"
import Window from "./Component/Window/Window"

import useAppManager from '../Manager/useAppManager'

function Os() {
  
  const {apps, openApp, closeApp, minimizeApp } = useAppManager()

  return (
    <div className="Os">
      <Wallpaper/>
      <TaskBar  />
    </div>
  )
}

export default Os
