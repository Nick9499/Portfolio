"use client"

import * as React from "react"
import { ContactComposeDialog } from "./ContactComposeDialog"

interface ContactModalContextValue {
  openContact: (options?: { subject?: string }) => void
  closeContact: () => void
}

const ContactModalContext = React.createContext<ContactModalContextValue | undefined>(
  undefined
)

/** Provides global trigger access to the Gmail-style contact composer dialog. */
export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [initialSubject, setInitialSubject] = React.useState("")

  const openContact = React.useCallback((options?: { subject?: string }) => {
    setInitialSubject(options?.subject ?? "")
    setOpen(true)
  }, [])

  const closeContact = React.useCallback(() => {
    setOpen(false)
  }, [])

  return (
    <ContactModalContext.Provider value={{ openContact, closeContact }}>
      {children}
      <ContactComposeDialog
        open={open}
        onClose={closeContact}
        initialSubject={initialSubject}
      />
    </ContactModalContext.Provider>
  )
}

/** Hook returning `{ openContact, closeContact }` to launch the email composer from any link or button. */
export function useContactModal() {
  const context = React.useContext(ContactModalContext)
  if (!context) {
    throw new Error("useContactModal must be used inside ContactModalProvider")
  }
  return context
}

interface OpenContactButtonProps {
  className?: string
  subject?: string
  ariaLabel?: string
  children: React.ReactNode
}

/** Client trigger button allowing Server Components (like Footer) to open the contact compose modal. */
export function OpenContactButton({
  className,
  subject,
  ariaLabel,
  children,
}: OpenContactButtonProps) {
  const { openContact } = useContactModal()
  return (
    <button
      type="button"
      onClick={() => openContact(subject ? { subject } : undefined)}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </button>
  )
}
