import React from "react"
import type { Field } from "../models/Field"

export default function BlueprintCanvas({
  fields,
  onMove,
}: {
  fields: Field[]
  onMove: (id: string, x: number, y: number) => void
}) {
  function dragStart(e: React.DragEvent, id: string) {
    e.dataTransfer.setData("fieldId", id)
  }

  function drop(e: React.DragEvent) {
    const id = e.dataTransfer.getData("fieldId")
    const rect = e.currentTarget.getBoundingClientRect()
    onMove(id, e.clientX - rect.left, e.clientY - rect.top)
  }

  return (
    <div
      className="relative border-2 border-dashed border-blue-300 h-[450px] bg-blue-50 rounded-xl p-4 shadow-inner"
      onDragOver={(e) => e.preventDefault()}
      onDrop={drop}
    >
      {fields.length === 0 && (
        <p className="text-gray-500 text-center mt-40">
          Drag fields here to design your contract
        </p>
      )}

      {fields.map((f) => (
        <div
          key={f.id}
          draggable
          onDragStart={(e) => dragStart(e, f.id)}
          className="absolute bg-white border border-gray-300 px-3 py-1 shadow-md cursor-move rounded-lg text-sm font-medium hover:shadow-lg transition"
          style={{ left: f.position.x, top: f.position.y }}
        >
          {f.label}
        </div>
      ))}
    </div>
  )
}
