"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

// 1. Tạo Context để quản lý Variant
type TabsVariant = "default" | "underline"

const TabsContext = React.createContext<{ variant: TabsVariant }>({
  variant: "default",
})

// 2. Cập nhật component Tabs (Cha)
interface TabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  variant?: TabsVariant
}

function Tabs({ className, variant = "default", ...props }: TabsProps) {
  return (
    <TabsContext.Provider value={{ variant }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        className={cn("flex flex-col gap-2", className)}
        {...props}
      />
    </TabsContext.Provider>
  )
}

// 3. Cập nhật TabsList
function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  const { variant } = React.useContext(TabsContext)

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        // Base styles
        "inline-flex items-center justify-center text-muted-foreground",

        // Default Style
        variant === "default" && "bg-muted h-9 w-fit rounded-lg p-[3px]",

        // Underline Style (Trong suốt, gạch chân track, full width hoặc auto tùy ý)
        variant === "underline" && "bg-transparent w-full justify-start border-b rounded-none p-0",

        className
      )}
      {...props}
    />
  )
}

// 4. Cập nhật TabsTrigger
function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { variant } = React.useContext(TabsContext)

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        // Base Styles (Chung cho cả 2)
        "inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",

        // === DEFAULT STYLE (Pill shape) ===
        variant === "default" &&
        "h-[calc(100%-1px)] flex-1 rounded-md px-2 py-1 border border-transparent " +
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm " +
        "focus-visible:ring-[3px] focus-visible:border-ring focus-visible:ring-ring/50 " +
        "dark:data-[state=active]:bg-input/30 dark:text-muted-foreground",

        // === UNDERLINE STYLE (Gạch chân) ===
        variant === "underline" &&
        "rounded-none border-b-2 border-transparent bg-transparent px-4 py-2 " +
        "hover:text-foreground " +
        "data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none",

        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }