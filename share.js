import QRCode from 'qrcode'

const DEMO_URL = 'https://tools.xiaosang.cc/sunken-voyage/'
const track = (name, data = {}) => window.umami?.track(name, { scope: 'site', ...data })

export async function openShareCard({ canvas, stopIndex, stopTitle, modeLabel, lang, renderNow }) {
  const dialog = document.querySelector('#card')
  const get = s => dialog.querySelector(s)
  const isEn = lang === 'en'
  const setStatus = t => { get('p').textContent = t }

  get('h2').textContent = isEn ? 'Share 3D Route Map' : '分享航线图鉴'
  get('#copy').textContent = isEn ? 'Copy Link' : '复制链接'
  get('#save').textContent = isEn ? 'Download PNG' : '下载 PNG'
  get('#native').textContent = isEn ? 'System Share' : '系统分享'

  dialog.showModal()
  track('share_card_open', { stop: stopIndex + 1 })
  dialog.onclick = e => { if (e.target === dialog) dialog.close() }
  get('img').hidden = true
  get('#save').disabled = true
  get('#native').hidden = true

  get('#copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_URL)
      setStatus(isEn ? 'Link copied to clipboard' : '链接已复制')
      track('share_link_copy')
    } catch {
      setStatus(DEMO_URL)
    }
  }

  setStatus(isEn ? 'Generating share card…' : '正在生成分享卡片…')

  try {
    if (document.fonts?.ready) await document.fonts.ready
    renderNow?.()

    const card = document.createElement('canvas')
    card.width = 1080
    card.height = 1260
    const ctx = card.getContext('2d')

    const bg = ctx.createLinearGradient(0, 0, 0, 1260)
    bg.addColorStop(0, '#0c2334')
    bg.addColorStop(1, '#06111c')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 1080, 1260)

    ctx.strokeStyle = '#f3ca8340'
    ctx.lineWidth = 2
    ctx.strokeRect(28, 28, 1024, 1204)

    ctx.fillStyle = '#f3ca83'
    ctx.font = '600 26px system-ui, sans-serif'
    ctx.fillText(
      isEn
        ? `SUNKEN VOYAGE  /  ACT ${String(stopIndex + 1).padStart(2, '0')} · ${modeLabel}`
        : `沉落宝藏之战  /  第 ${String(stopIndex + 1).padStart(2, '0')} 幕 · ${modeLabel}`,
      60,
      92
    )

    ctx.fillStyle = '#eee7d6'
    ctx.font = '600 54px "Songti SC", Georgia, serif'
    ctx.fillText(
      isEn ? 'Battle for the Sunken Treasure' : '加勒比海盗 · 沉落宝藏之战',
      60,
      166
    )

    ctx.fillStyle = '#8da5b4'
    ctx.font = '400 28px system-ui, sans-serif'
    ctx.fillText(
      isEn
        ? `3D Spatial Route Study · ${stopTitle}`
        : `上海迪士尼 3D 航线与布景空间模型 · ${stopTitle}`,
      60,
      216
    )

    // Snapshot frame
    const boxX = 60, boxY = 252, boxW = 960, boxH = 620
    ctx.save()
    ctx.fillStyle = '#07131e'
    ctx.fillRect(boxX, boxY, boxW, boxH)
    const scale = Math.max(boxW / canvas.width, boxH / canvas.height)
    const drawW = canvas.width * scale
    const drawH = canvas.height * scale
    ctx.beginPath()
    ctx.rect(boxX, boxY, boxW, boxH)
    ctx.clip()
    ctx.drawImage(canvas, boxX + (boxW - drawW) / 2, boxY + (boxH - drawH) / 2, drawW, drawH)
    ctx.restore()
    ctx.strokeStyle = '#304653'
    ctx.lineWidth = 2
    ctx.strokeRect(boxX, boxY, boxW, boxH)

    // Footer text + QR
    ctx.fillStyle = '#eee7d6'
    ctx.font = '600 36px system-ui, sans-serif'
    ctx.fillText(
      isEn ? '12 Acts · Orbit, Plan & Boat POV' : '12 幕航线 · 全景 / 俯视 / 乘船视角',
      60,
      956
    )
    ctx.fillStyle = '#9bb5c4'
    ctx.font = '400 27px system-ui, sans-serif'
    ctx.fillText(
      isEn ? 'Scan to explore the 3D ride layout & GLB model.' : '扫码在线旋转水道布局、逐幕对照 4K 实拍。',
      60,
      1012
    )
    ctx.fillStyle = '#f3ca83'
    ctx.font = '500 25px ui-monospace, SFMono-Regular, monospace'
    ctx.fillText(DEMO_URL, 60, 1140)
    ctx.fillStyle = '#6f8796'
    ctx.font = '400 22px system-ui, sans-serif'
    ctx.fillText(
      isEn ? 'Spatial study inferred from public references · Not to engineering scale' : '根据公开资料推演的空间示意模型 · 非等比例',
      60,
      1182
    )

    const qr = await QRCode.toCanvas(DEMO_URL, { width: 224, margin: 3, color: { dark: '#07131e', light: '#eee7d6' } })
    ctx.drawImage(qr, 796, 924)

    const blob = await new Promise(resolve => card.toBlob(resolve, 'image/png'))
    if (!blob) throw new Error('toBlob failed')

    const file = new File([blob], 'sunken-voyage-card.png', { type: 'image/png' })
    const src = URL.createObjectURL(file)
    get('img').src = src
    get('img').hidden = false
    dialog.onclose = () => setTimeout(() => URL.revokeObjectURL(src), 3000)

    get('#save').disabled = false
    get('#save').onclick = () => {
      const a = document.createElement('a')
      a.download = file.name
      a.href = src
      document.body.append(a)
      a.click()
      a.remove()
      setStatus(isEn ? 'Download started' : '已发起 PNG 下载')
      track('share_card_download')
    }

    if (navigator.canShare?.({ files: [file] })) {
      get('#native').hidden = false
      get('#native').onclick = async () => {
        try {
          await navigator.share({
            files: [file],
            title: isEn ? 'Sunken Voyage · 3D Route Map' : '沉落宝藏之战 · 3D 航线图鉴',
            url: DEMO_URL
          })
          track('share_card_native')
        } catch {
          setStatus(isEn ? 'Share cancelled — download or copy link instead.' : '分享已取消，可下载图片或复制链接')
        }
      }
    }

    setStatus(isEn ? 'Share card ready' : '分享卡片已生成')
  } catch {
    setStatus(isEn ? 'Card generation failed — copy the link below.' : '卡片生成失败，可复制链接分享')
  }
}
