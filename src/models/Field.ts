export type FieldType = "text" | "date" | "signature" | "checkbox"

export type Field = {
  id: string
  type: FieldType
  label: string
  position: { x: number; y: number }
  value?: string | boolean
}
