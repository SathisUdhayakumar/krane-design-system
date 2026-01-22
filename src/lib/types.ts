export type VariantProps<T> = T extends (props: infer P) => any
  ? P extends { variant?: infer V }
    ? V
    : never
  : never

export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}
