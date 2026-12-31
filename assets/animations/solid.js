/*
 * C++(WebAssembly)로 그린 입체 그림을 karpathy의 conceptAnimation에 잇는다. player.js 뒤에 읽는다.
 *
 * 장면마다 WebAssembly 파일 하나가 브라우저 안에서 그 시각의 입체 그림을 계산한다.
 * 이 파일은 그 그림을 캔버스에 놓고, 장면의 words(pen, time, view, k, at, P)가 또렷한 한국어 글자와
 * 보조 표식을 얹는다. 느린 기기에서는 움직이는 동안 해상도를 낮추고, 멈추면 다시 또렷하게 그린다.
 * C++ 원본과 엔진은 joonan30/chaek 저장소의 karpathy/solid-cpp/와 각 장의 <장면>-cpp/에 있다.
 */
(() => {
  const C = {
    INK: '#1f2d33',
    MUTED: '#58676e',
    BIO: '#00a087',
    MODEL: '#3c5488',
    HUMAN: '#e69f00',
    RISK: '#e64b35',
    TOOL: '#4dbbd5',
    WIKI: '#4a1442',
    GOLD: '#ffd24c',
    BASE: { A: '#3a8e80', C: '#5c7eb2', G: '#d69614', T: '#d66a54' },
  }

  function makeParts(pen, view) {
    const shown = (a) => a > 0.004
    function faded(a, draw) {
      if (!shown(a)) return
      pen.save()
      pen.globalAlpha *= Math.min(1, a)
      draw()
      pen.restore()
    }
    function say(text, x, y, a = 1, { size = 12, weight = 600, align = 'left', color = C.INK, halo = 3.5, style = '', baseline = 'alphabetic', font = view.font } = {}) {
      faded(a, () => {
        pen.font = `${style} ${weight} ${size}px ${font}`.trim()
        pen.textAlign = align
        pen.textBaseline = baseline
        if (halo > 0) {
          pen.strokeStyle = 'rgba(255,255,255,0.92)'
          pen.lineWidth = halo
          pen.lineJoin = 'round'
          pen.strokeText(text, x, y)
        }
        pen.fillStyle = color
        pen.fillText(text, x, y)
      })
    }
    function wide(text, { size = 12, weight = 600, style = '', font = view.font } = {}) {
      pen.font = `${style} ${weight} ${size}px ${font}`.trim()
      return pen.measureText(text).width
    }
    function box(x, y, w, h, r, fill, line = 0.9, stroke = '#1f2d33') {
      pen.beginPath()
      pen.roundRect(x, y, w, h, r)
      if (fill) { pen.fillStyle = fill; pen.fill() }
      if (line) { pen.strokeStyle = stroke; pen.lineWidth = line; pen.stroke() }
    }
    function disc(x, y, r, fill, line = 0.9, stroke = '#1f2d33') {
      pen.beginPath()
      pen.arc(x, y, r, 0, Math.PI * 2)
      if (fill) { pen.fillStyle = fill; pen.fill() }
      if (line) { pen.strokeStyle = stroke; pen.lineWidth = line; pen.stroke() }
    }
    function path(points, color = C.INK, width = 1.4, dash = []) {
      pen.save()
      pen.strokeStyle = color
      pen.lineWidth = width
      if (dash.length) pen.setLineDash(dash)
      pen.beginPath()
      points.forEach((p, i) => pen[i ? 'lineTo' : 'moveTo'](p[0], p[1]))
      pen.stroke()
      pen.restore()
    }
    return { C, faded, say, wide, box, disc, path }
  }

  window.solidAnimation = async ({ wasm, picture, describe, sizes, words, caption, setup, needs, ...rest }) => {
    const { mix } = motion
    try {
      const file = await fetch(wasm)
      const { instance } = await WebAssembly.instantiate(await file.arrayBuffer(), { env: Math })
      const cpp = instance.exports
      cpp.init()
      const at = new Float32Array(cpp.memory.buffer, cpp.info(), 1024)
      const sheet = document.createElement('canvas')
      const sheetPen = sheet.getContext('2d')
      let P
      let quality = 1
      let cost = 0
      let sharpen = 0
      let last = -1

      function solid(pen, time, view, full) {
        const most = Math.min(pen.canvas.width / P.W, view.narrow ? 2.3 : 2.2)
        const scale = Math.max(Math.min(1, most), most * (full ? 1 : quality))
        const [w, h] = [Math.round(P.W * scale), Math.round(P.H * scale)]
        const from = performance.now()
        cpp.frame(time, w, h, scale, view.narrow ? 1 : 0)
        if (sheet.width !== w || sheet.height !== h) Object.assign(sheet, { width: w, height: h })
        sheetPen.putImageData(new ImageData(new Uint8ClampedArray(cpp.memory.buffer, cpp.pixels(), 4 * w * h), w, h), 0, 0)
        if (!full) {
          cost = mix(cost, performance.now() - from, 0.2)
          if (cost > 22 && quality > 0.45) [quality, cost] = [quality * 0.85, 13]
        }
        pen.globalAlpha = 1
        pen.imageSmoothingQuality = 'high'
        pen.drawImage(sheet, 0, 0, P.W, P.H)
        pen.save()
        words(pen, time, view, makeParts(pen, view), at, P)
        pen.restore()
      }

      conceptAnimation({
        ...rest,
        size: ({ narrow }) => sizes[narrow ? 1 : 0],
        setup(view) {
          const [W, H] = sizes[view.narrow ? 1 : 0]
          P = { W, H, narrow: view.narrow, ...(setup ? setup(view) : {}) }
          if (needs) for (const [i, v] of Object.entries(needs())) at[i] = v
        },
        paint(pen, time, view) {
          solid(pen, time, view, Math.abs(time - last) > 0.2 || time === last)
          last = time
          clearTimeout(sharpen)
          if (quality < 1) sharpen = setTimeout(() => solid(pen, time, view, true), 250)
        },
        caption: (time, view) => caption(time, view, at),
      })
    } catch (error) {
      console.warn(error)
      document.body.style.margin = 0
      document.body.innerHTML = `<img src="${picture}" alt="${describe}" style="display:block;width:100%">`
    }
  }
})()
