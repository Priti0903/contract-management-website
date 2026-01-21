import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import type { Contract } from "../models/Contract"
import AppLayout from "../components/AppLayout"

function professionalLabel(type: string) {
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

export default function ContractCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [contract, setContract] = useState<Contract | null>(null)

  useEffect(() => {
    const blueprints = JSON.parse(
      localStorage.getItem("blueprints") || "[]"
    )
    const bp = blueprints.find((b: any) => b.id === id)
    if (!bp) return

    // 🔥 OVERRIDE LABELS HERE
    const fixedFields = bp.fields.map((f: any) => ({
      ...f,
      label: professionalLabel(f.type),
    }))

    setContract({
      id: crypto.randomUUID(),
      name: bp.name + " Contract",
      blueprintId: bp.id,
      blueprintName: bp.name,
      fields: fixedFields,
      status: "CREATED",
      createdAt: new Date().toISOString(),
    })
  }, [id])

  function updateFieldValue(fieldId: string, value: any) {
    if (!contract) return
    setContract({
      ...contract,
      fields: contract.fields.map((f) =>
        f.id === fieldId ? { ...f, value } : f
      ),
    })
  }

  function saveContract() {
    if (!contract) return

    const termsField = contract.fields.find(
      (f) => f.type === "checkbox"
    )

    if (termsField && !termsField.value) {
      alert("You must accept the Terms & Conditions before saving.")
      return
    }

    const existing = JSON.parse(
      localStorage.getItem("contracts") || "[]"
    )

    localStorage.setItem(
      "contracts",
      JSON.stringify([...existing, contract])
    )

    alert("Contract Created!")
    navigate("/")
  }

  return (
    <AppLayout
      title="Create Contract"
      subtitle="Fill in the contract details generated from the blueprint."
    >
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg p-14 space-y-10 transition hover:shadow-xl">

        <h2 className="text-3xl font-medium text-[#0F766E]">
          {contract?.name}
        </h2>

        {contract?.fields.map((f) => (
          <div key={f.id}>
            <label className="text-sm font-medium text-[#1F2933] block mb-3">
              {f.label}
            </label>

            {f.type === "text" && (
              <input
                type="text"
                placeholder="Enter full name"
                className="border border-[#E5E7EB] px-6 py-4 rounded-xl w-full focus:ring-2 focus:ring-[#0F766E] outline-none"
                onChange={(e) =>
                  updateFieldValue(f.id, e.target.value)
                }
              />
            )}

            {f.type === "date" && (
              <input
                type="date"
                className="border border-[#E5E7EB] px-6 py-4 rounded-xl w-full focus:ring-2 focus:ring-[#0F766E] outline-none"
                onChange={(e) =>
                  updateFieldValue(f.id, e.target.value)
                }
              />
            )}

            {f.type === "signature" && (
              <input
                type="text"
                placeholder="Type your full name as signature"
                className="border border-[#E5E7EB] px-6 py-4 rounded-xl w-full focus:ring-2 focus:ring-[#0F766E] outline-none italic"
                onChange={(e) =>
                  updateFieldValue(f.id, e.target.value)
                }
              />
            )}

            {f.type === "checkbox" && (
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 accent-[#0F766E]"
                  onChange={(e) =>
                    updateFieldValue(f.id, e.target.checked)
                  }
                />
                <span className="text-sm text-gray-700">
                  I agree to the{" "}
                  <span className="underline text-[#0F766E] cursor-pointer">
                    Terms & Conditions
                  </span>
                </span>
              </div>
            )}
          </div>
        ))}

        <button
          className="bg-[#0F766E] text-white py-4 rounded-xl w-full transition hover:bg-[#0D5C56]"
          onClick={saveContract}
        >
          Save Contract
        </button>
      </div>
    </AppLayout>
  )
}
