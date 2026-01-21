import React from "react"
import type { ContractStatus } from "../models/Contract"

const steps: ContractStatus[] = [
  "CREATED",
  "APPROVED",
  "SENT",
  "SIGNED",
  "LOCKED",
]

export default function StatusTimeline({ status }: { status: ContractStatus }) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {steps.map((s) => (
        <span
          key={s}
          className={`px-3 py-1 rounded-full text-xs ${
            s === status
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {s}
        </span>
      ))}
    </div>
  )
}
