export type Field = {
  id: string
  type: "text" | "date" | "signature" | "checkbox"
  label: string
  position: { x: number; y: number }
  value?: string | boolean
}
