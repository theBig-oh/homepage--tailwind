import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

type DialogProps = {
	open: boolean
	onClose: () => void
	titleId: string
	children: ReactNode
}

function Dialog({ open, onClose, titleId, children }: DialogProps) {
	const ref = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const dialog = ref.current
		if (!dialog) return

		if (open && !dialog.open) dialog.showModal()
		if (!open && dialog.open) dialog.close()
	}, [open])

	useEffect(() => {
		if (!open) return

		const previous = document.body.style.overflow
		document.body.style.overflow = 'hidden'

		return () => {
			document.body.style.overflow = previous
		}
	}, [open])

	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			className="dialog m-auto bg-transparent backdrop:backdrop-blur-sm"
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) onClose()
			}}
		>
			{children}
		</dialog>
	)
}

export default Dialog
