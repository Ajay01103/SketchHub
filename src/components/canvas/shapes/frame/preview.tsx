export const FramePreview = ({
  startWorld,
  currentWorld,
}: {
  startWorld: { x: number; y: number }
  currentWorld: { x: number; y: number }
}) => {
  const x = Math.min(startWorld.x, currentWorld.x)
  const y = Math.min(startWorld.y, currentWorld.y)
  const w = Math.abs(currentWorld.x - startWorld.x)
  const h = Math.abs(currentWorld.y - startWorld.y)

  return (
    <div
      className="absolute pointer-events-none border-2 border-dashed border-gray-800"
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        backgroundColor: "rgba(0, 0, 0, 0.02)", // Very subtle background to not obscure content
        borderRadius: "8px", // Rounded borders to match final frame
      }}
    />
  )
}
