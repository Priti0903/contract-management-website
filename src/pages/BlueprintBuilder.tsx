import React, { useState } from "react"
import { v4 as uuid } from "uuid"
import type { Field, FieldType } from "../models/Field"
import BlueprintCanvas from "../components/BlueprintCanvas"
import AppLayout from "../components/AppLayout"

function getDefaultLabel(type: FieldType) {
  switch (type) {
    case "text":
      return "Full Name"
    case "date":
      return "Date"
    case "signature":
      return "Signature"
    case "checkbox":
      return "Terms & Conditions"
    default:
      return "Field"
  }
}

export default function BlueprintBuilder() {
  const [name, setName] = useState("")
  const [fields, setFields] = useState<Field[]>([])

  function addField(type: FieldType) {
    const offset = fields.length * 40

    setFields([
      ...fields,
      {
        id: uuid(),
        type,
        label: getDefaultLabel(type),
        position: { x: 40, y: 40 + offset },
      },
    ])
  }

  function moveField(id: string, x: number, y: number) {
    setFields(
      fields.map((f) =>
        f.id === id ? { ...f, position: { x, y } } : f
      )
    )
  }

  function saveBlueprint() {
    if (!name.trim()) {
      alert("Please enter blueprint name")
      return
    }

    if (fields.length === 0) {
      alert("Add at least one field")
      return
    }

    const bp = {
      id: uuid(),
      name,
      fields,
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(
      localStorage.getItem("blueprints") || "[]"
    )

    localStorage.setItem(
      "blueprints",
      JSON.stringify([...existing, bp])
    )

    alert("Blueprint saved!")
    setName("")
    setFields([])
  }

  return (
    <AppLayout
      title="Blueprint Builder"
      subtitle="Design reusable contract templates with drag-and-drop fields."
    >
      <div className="grid grid-cols-4 gap-14">

        {/* Left Panel */}
        <div className="bg-white rounded-3xl shadow-lg p-12 space-y-8 transition hover:shadow-xl">
          <h3 className="text-2xl font-medium text-[#0F766E]">
            Blueprint Details
          </h3>

          <input
            className="border border-[#E5E7EB] px-6 py-4 rounded-xl w-full focus:ring-2 focus:ring-[#0F766E] outline-none"
            placeholder="Blueprint Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div>
            <p className="text-sm text-[#6B7280] mb-4">
              Add Fields
            </p>
            {["text", "date", "signature", "checkbox"].map((t) => (
              <button
                key={t}
                className="w-full border border-[#E5E7EB] rounded-xl py-4 mb-3 hover:bg-[#ECFDF5] transition"
                onClick={() => addField(t as FieldType)}
              >
                + {t.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            className="bg-[#0F766E] text-white py-4 rounded-xl w-full transition hover:bg-[#0D5C56]"
            onClick={saveBlueprint}
          >
            Save Blueprint
          </button>
        </div>

        {/* Canvas */}
        <div className="col-span-3 bg-white rounded-3xl shadow-lg p-12 transition hover:shadow-xl">
          <h3 className="text-2xl font-medium mb-8 text-[#0F766E]">
            Contract Layout
          </h3>
          <BlueprintCanvas fields={fields} onMove={moveField} />
        </div>
      </div>
    </AppLayout>
  )
}
