import TaskBar from "./Component/TaskBar/Taskbar"
import Wallpaper from "./Component/Wallpaper/Wallpaper"
import Window from "./Component/Window/Window"

import useAppManager from '../Manager/useAppManager'

function Os() {

  const { apps, openApp, closeApp, minimizeApp } = useAppManager()

  return (
    <div className="Os">
      <Wallpaper />
      <TaskBar openApp={openApp} />

      {apps.map(app => (
        <Window key={app.name} title={app.name} minimized={app.minimized} close={() => closeApp(app.name)} minimize={() => minimizeApp(app.name)} >
          <p>Hello world {app.name}</p>
        </Window>  
      ))}


    </div>
  )
}

export default Os
