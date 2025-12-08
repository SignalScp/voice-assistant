import { useEffect, useRef } from 'react'

export default function WaveVisualizer({ isActive }) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width = canvas.offsetWidth * 2
    const height = canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    let time = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      
      const centerY = height / 4
      const amplitude = isActive ? 30 : 10
      const frequency = 0.02
      const bars = 50

      for (let i = 0; i < bars; i++) {
        const x = (width / 2 / bars) * i
        const waveHeight = Math.sin(i * frequency + time) * amplitude * (isActive ? Math.random() * 0.5 + 0.5 : 0.3)
        
        const gradient = ctx.createLinearGradient(0, centerY - waveHeight, 0, centerY + waveHeight)
        gradient.addColorStop(0, isActive ? 'rgba(14, 165, 233, 0.8)' : 'rgba(14, 165, 233, 0.3)')
        gradient.addColorStop(1, isActive ? 'rgba(14, 165, 233, 0.4)' : 'rgba(14, 165, 233, 0.1)')
        
        ctx.fillStyle = gradient
        ctx.fillRect(x, centerY - waveHeight, width / 2 / bars - 2, waveHeight * 2)
      }

      time += isActive ? 0.1 : 0.03
      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isActive])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-32 rounded-2xl"
    />
  )
}