import appList from "../../Manager/appList"
import './Desktop.css'

type DesktopProps = {
    openApp: (name: string) => void
}

const Desktop = ({openApp}: DesktopProps) => {
    return(
        <div className="Desktop">
            {appList.map((App) => (
                <img src={App.icon} alt={App.name} height={60} onClick={() => openApp(App.name)} />
            ))}
        </div>
    )
}

export default Desktop