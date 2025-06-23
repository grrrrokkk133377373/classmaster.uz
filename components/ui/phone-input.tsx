import * as React from "react"
import { IMaskInput, IMaskInputProps } from "react-imask"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface PhoneInputProps extends Omit<IMaskInputProps<HTMLInputElement>, 'as'> {}

const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <IMaskInput
        as={Input}
        mask="+{998} (00) 000-00-00"
        inputRef={ref}
        className={cn("w-full", className)}
        {...props}
      />
    )
  }
)
PhoneInput.displayName = "PhoneInput"

export { PhoneInput } 