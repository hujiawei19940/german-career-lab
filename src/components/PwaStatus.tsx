import { useEffect, useRef, useState } from 'react'
import './PwaStatus.css'

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export function PwaStatus() {
  const [online, setOnline] = useState(navigator.onLine)
  const [offlineReady, setOfflineReady] = useState(false)
  const [updateReady, setUpdateReady] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [iosHelp, setIosHelp] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const supported = 'serviceWorker' in navigator
  const registration = useRef<ServiceWorkerRegistration | null>(null)
  const reloadAfterUpdate = useRef(false)
  const standalone = window.matchMedia('(display-mode: standalone)').matches || ('standalone' in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  useEffect(() => {
    const handleOnline = () => setOnline(true)
    const handleOffline = () => setOnline(false)
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)

    let active = true
    const handleControllerChange = () => {
      if (reloadAfterUpdate.current) window.location.reload()
      else setOfflineReady(true)
    }
    const checkForUpdate = () => {
      if (navigator.onLine) void registration.current?.update().catch(() => undefined)
    }

    if (supported) {
      navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange)
      if (import.meta.env.PROD) {
        navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL, updateViaCache: 'none' }).then(registered => {
          if (!active) return
          registration.current = registered
          if (registered.active && navigator.serviceWorker.controller) setOfflineReady(true)
          if (registered.waiting && navigator.serviceWorker.controller) setUpdateReady(true)
          const watchWorker = (worker: ServiceWorker | null) => {
            worker?.addEventListener('statechange', () => {
              if (!active || worker.state !== 'installed') return
              if (navigator.serviceWorker.controller) setUpdateReady(true)
              else setOfflineReady(true)
            })
          }
          watchWorker(registered.installing)
          registered.addEventListener('updatefound', () => watchWorker(registered.installing))
        }).catch(() => undefined)
      }
      window.addEventListener('online', checkForUpdate)
    }

    return () => {
      active = false
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      if (supported) {
        window.removeEventListener('online', checkForUpdate)
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange)
      }
    }
  }, [supported])

  const install = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }
  const update = () => {
    const waiting = registration.current?.waiting
    if (!waiting) return
    reloadAfterUpdate.current = true
    waiting.postMessage({ type: 'SKIP_WAITING' })
  }

  return <aside className={`pwa-status ${online ? 'is-online' : 'is-offline'}`} aria-live="polite">
    <div className="pwa-status-line"><i/><strong>{online ? 'Online' : 'Offline'}</strong>{offlineReady && <span>{online ? '离线学习已就绪' : '正在使用已缓存的学习内容'}</span>}{!supported && <span>当前浏览器不支持离线缓存</span>}</div>
    {updateReady && online && <div className="pwa-action-row"><span>有新版本可用，学习记录会保存在此设备。</span><button onClick={update}>更新应用</button></div>}
    {installPrompt && !standalone && <div className="pwa-action-row"><span>安装 German Career Lab</span><button onClick={() => void install()}>安装</button></div>}
    {ios && !standalone && <div className="pwa-action-row"><button className="pwa-ios-help" onClick={() => setIosHelp(value => !value)}>iPhone/iPad 安装说明</button>{iosHelp && <span>在 Safari 中点“分享”，再选“添加到主屏幕”。</span>}</div>}
    {!online && <p className="pwa-offline-copy">当前页面和已缓存模块可离线使用。语音播放取决于设备已安装的德语语音；不可用时不影响阅读和练习。</p>}
    {offlineReady && online && !updateReady && !dismissed && <div className="pwa-ready-row"><span>课程资源已保存在此设备，可离线学习。</span><button aria-label="关闭提示" onClick={() => setDismissed(true)}>×</button></div>}
  </aside>
}
