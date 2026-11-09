"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface CommandContextValue {
  search: string
  setSearch: (s: string) => void
}

const CommandContext = React.createContext<CommandContextValue | undefined>(undefined)

const Command = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const [search, setSearch] = React.useState("")

  return (
    <CommandContext.Provider value={{ search, setSearch }}>
      <div
        ref={ref}
        className={cn(
          "flex h-full w-full flex-col overflow-hidden rounded-xl bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  )
})
Command.displayName = "Command"

const CommandInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  const context = React.useContext(CommandContext)

  return (
    <div className="flex items-center border-b border-zinc-200 dark:border-zinc-800 px-3">
      <Search className="mr-2 h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />
      <input
        ref={ref}
        value={context?.search ?? ""}
        onChange={(e) => context?.setSearch(e.target.value)}
        className={cn(
          "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50 text-zinc-900 dark:text-zinc-100",
          className
        )}
        {...props}
      />
    </div>
  )
})
CommandInput.displayName = "CommandInput"

const CommandList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("max-h-[320px] overflow-y-auto overflow-x-hidden p-2", className)}
    {...props}
  >
    {children}
  </div>
))
CommandList.displayName = "CommandList"

const CommandEmpty = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>((props, ref) => {
  return (
    <div
      ref={ref}
      className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400"
      {...props}
    />
  )
})
CommandEmpty.displayName = "CommandEmpty"

const CommandGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { heading?: string }
>(({ className, heading, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("overflow-hidden p-1 text-zinc-900 dark:text-zinc-100", className)}
    {...props}
  >
    {heading && (
      <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-mono">
        {heading}
      </div>
    )}
    {children}
  </div>
))
CommandGroup.displayName = "CommandGroup"

const CommandItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { onSelect?: () => void; keywords?: string[] }
>(({ className, onSelect, children, ...props }, ref) => (
  <div
    ref={ref}
    role="option"
    aria-selected="false"
    onClick={onSelect}
    className={cn(
      "relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm outline-none hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100 transition-colors duration-150 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 text-zinc-700 dark:text-zinc-300",
      className
    )}
    {...props}
  >
    {children}
  </div>
))
CommandItem.displayName = "CommandItem"

const CommandShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest text-zinc-400 dark:text-zinc-500 font-mono",
        className
      )}
      {...props}
    />
  )
}
CommandShortcut.displayName = "CommandShortcut"

export {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
}
