import { CheckCircleIcon, XCircleIcon } from './Icons'

export default function Toast({ toast }) {
  if (!toast) return null
  const Icon = toast.type === 'success' ? CheckCircleIcon : XCircleIcon
  return (
    <div className={`toast toast-${toast.type}`}>
      <Icon size={20} />
      <span>{toast.msg}</span>
    </div>
  )
}
