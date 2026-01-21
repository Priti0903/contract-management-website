import React, { useEffect, useState } from "react"
import type { Contract } from "../models/Contract"
import { nextStatuses } from "../utils/lifecycle"
import { Link } from "react-router-dom"
import StatusTimeline from "../components/StatusTimeline"
import { exportContractPDF } from "../utils/pdf"
import AppLayout from "../components/AppLayout"

export default function Dashboard() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [blueprints, setBlueprints] = useState<any[]>([])
  const [filter, setFilter] = useState("ALL")

  useEffect(() => {
    setContracts(JSON.parse(localStorage.getItem("contracts") || "[]"))
    setBlueprints(JSON.parse(localStorage.getItem("blueprints") || "[]"))
  }, [])

  function updateStatus(id: string, status: any) {
    const updated = contracts.map((c) =>
      c.id === id ? { ...c, status } : c
    )
    setContracts(updated)
    localStorage.setItem("contracts", JSON.stringify(updated))
  }

  const filtered = contracts.filter((c) => {
    if (filter === "ALL") return true
    if (filter === "ACTIVE")
      return ["CREATED", "APPROVED", "SENT"].includes(c.status)
    if (filter === "SIGNED")
      return ["SIGNED", "LOCKED"].includes(c.status)
    return true
  })

  return (
    <AppLayout
      title="Contracts"
      subtitle="Create, track, and manage contracts across their full lifecycle."
    >
      <div className="space-y-16">

        {/* Filters */}
        <div className="flex gap-4">
          {["ALL", "ACTIVE", "SIGNED"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-8 py-3 rounded-full text-sm font-medium transition ${
                filter === f
                  ? "bg-[#0F766E] text-white shadow-lg"
                  : "bg-white hover:bg-[#ECFDF5]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Create From Blueprint */}
        <div className="bg-white rounded-3xl shadow-lg p-12 transition hover:shadow-xl">
          <h3 className="text-2xl font-medium mb-8 text-[#0F766E]">
            Create from Blueprint
          </h3>

          <div className="grid grid-cols-3 gap-8">
            {blueprints.map((bp) => (
              <Link
                key={bp.id}
                to={`/contract/${bp.id}`}
                className="border border-[#E5E7EB] rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition bg-gradient-to-br from-white to-[#ECFDF5]"
              >
                <p className="font-medium text-xl text-[#1F2933]">
                  {bp.name}
                </p>
                <p className="text-sm text-[#6B7280] mt-3">
                  Click to generate contract
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Contracts Table */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition hover:shadow-xl">
          <table className="w-full">
            <thead className="bg-[#ECFDF5] text-sm text-[#1F2933]">
              <tr>
                <th className="p-6 text-left">Contract</th>
                <th className="p-6 text-left">Blueprint</th>
                <th className="p-6 text-left">Status</th>
                <th className="p-6 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center p-12 text-[#6B7280] italic"
                  >
                    No contracts created yet. Create one from a blueprint above.
                  </td>
                </tr>
              )}

              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-t hover:bg-[#ECFDF5] transition"
                >
                  <td className="p-6 font-medium">
                    {c.name}
                  </td>
                  <td className="p-6">
                    {c.blueprintName}
                  </td>
                  <td className="p-6 space-y-3">
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-medium ${
                        c.status === "CREATED" && "bg-gray-200 text-gray-800"
                      } ${
                        c.status === "APPROVED" && "bg-[#F3E7C3] text-[#8A6D1D]"
                      } ${
                        c.status === "SENT" && "bg-indigo-100 text-indigo-700"
                      } ${
                        c.status === "SIGNED" && "bg-green-100 text-green-700"
                      } ${
                        c.status === "LOCKED" && "bg-[#0F766E] text-white"
                      }`}
                    >
                      {c.status}
                    </span>

                    <StatusTimeline status={c.status} />
                  </td>
                  <td className="p-6 space-x-2">
                    {nextStatuses(c.status).map((s) => (
                      <button
                        key={s}
                        className="bg-[#F3E7C3] hover:bg-[#EAD8A6] px-4 py-2 rounded-full text-sm transition"
                        onClick={() => updateStatus(c.id, s)}
                      >
                        {s}
                      </button>
                    ))}

                    <button
                      className="bg-[#0F766E] text-white px-4 py-2 rounded-full text-sm transition hover:bg-[#0D5C56]"
                      onClick={() => exportContractPDF(c)}
                    >
                      Export PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  )
}
