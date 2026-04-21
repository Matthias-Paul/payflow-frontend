"use client"

import { Controller, type FieldValues } from "react-hook-form"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const CustomInput = <TFieldValues extends FieldValues>({
  form,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
}: CustomInputProps<TFieldValues>) => {
  const inputId = `auth-${String(name)}`

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <div className="form-item w-full sm:flex-1">
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel className="form-label" htmlFor={inputId}>
              {label}
            </FieldLabel>
            <Input
              {...field}
              id={inputId}
              type={type}
              autoComplete={autoComplete}
              aria-invalid={fieldState.invalid}
              placeholder={placeholder}
              className="input-class"
            />
            {fieldState.invalid && (
              <FieldError className="form-message mt-2" errors={[fieldState.error]} />
            )}
          </Field>
        </div>
      )}
    />
  )
}

export default CustomInput
