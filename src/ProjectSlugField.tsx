"use client";

import { TextInput, useField, useFormFields, useLocale } from "@payloadcms/ui";
import type { TextFieldClientProps } from "payload";
import { useEffect, useState } from "react";
import { normalizeSlug } from "./projectSlug.mjs";

export function ProjectSlugField(props: TextFieldClientProps) {
  const { code } = useLocale();
  return <LocalizedSlug key={code} {...props} />;
}

function LocalizedSlug({ field, path, readOnly }: TextFieldClientProps) {
  const title = useFormFields(([fields]) => fields.title?.value);
  const { value, initialValue, setValue, disabled, showError } = useField<string>({ path });
  const [manual, setManual] = useState(false);
  const generated = typeof title === "string" ? normalizeSlug(title) : "";

  useEffect(() => {
    if (!manual && !initialValue && !disabled && !readOnly && generated !== (value ?? "")) {
      setValue(generated);
    }
  }, [manual, initialValue, disabled, readOnly, generated, value, setValue]);

  return (
    <TextInput
      path={path}
      label={field.label}
      localized
      required
      readOnly={readOnly || disabled}
      showError={showError}
      value={value ?? ""}
      onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        setManual(true);
        setValue(event.target.value);
      }}
    />
  );
}
