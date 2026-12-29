import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'text'
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'text'
}

const classFor = (variant: ButtonProps['variant'] = 'secondary') =>
  `button button--${variant}`

export function Button({ variant, className = '', ...props }: ButtonProps) {
  return (
    <button className={`${classFor(variant)} ${className}`.trim()} {...props} />
  )
}

export function LinkButton({
  variant,
  className = '',
  ...props
}: LinkButtonProps) {
  return <a className={`${classFor(variant)} ${className}`.trim()} {...props} />
}
