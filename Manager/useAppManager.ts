import { useState } from "react"


type App = {
    name: string
    minimized: boolean
}

const useAppManager = () => {
    const [apps, setApps] = useState<App[]>([])

    const openApp = (name: string) => {
        const app = apps.find(app => app.name === name)

        if (app) {
            restoreApp(name)
            return
        }

        setApps([...apps, { name, minimized: false }])
    }

    const closeApp = (name: string) => {
        setApps(apps.filter(app => app.name !== name))
    }

    const minimizeApp = (name: string) => {
        setApps(apps.map(app =>
            app.name === name ? { ...app, minimized: true } : app
        ))
    }

    const restoreApp = (name: string) => {
        setApps(apps.map(app =>
            app.name === name ? { ...app, minimized: false } : app
        ))
    }

    return { apps, openApp, closeApp, minimizeApp, restoreApp }
}

export default useAppManager