import Desktop from "./Component/Desktop/Desktop"
import TaskBar from "./Component/TaskBar/Taskbar"
import Wallpaper from "./Component/Wallpaper/Wallpaper"
import Window from "./Component/Window/Window"
import appList from "./Manager/appList"

import useAppManager from './Manager/useAppManager'

function Os() {

  const { apps, openApp, closeApp, minimizeApp } = useAppManager()

  return (
    <div className="Os">
      <Wallpaper />
      <TaskBar openApp={openApp} />
      <Desktop openApp={openApp}  />
      
      {apps.map((app) => {
        const appInfo = appList.find(item => item.name === app.name)

        if(!appInfo) return null

        const App = appInfo.component

        return(
          <Window height={appInfo.height} width={appInfo.width} key={app.name} title={app.name} minimized={app.minimized} close={() => closeApp(app.name)} minimize={() => minimizeApp(app.name)}><App/></Window>
        )
      })}



    </div>
  )
}

export default Os







