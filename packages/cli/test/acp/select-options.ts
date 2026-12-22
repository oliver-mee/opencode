import type { SessionConfigOption } from "@agentclientprotocol/sdk"

export function currentValue(
  result: { readonly configOptions?: readonly SessionConfigOption[] | null } | undefined,
  id: string,
) {
  return result?.configOptions?.find((option) => option.id === id)?.currentValue
}

export function selectValues(
  result: { readonly configOptions?: readonly SessionConfigOption[] | null } | undefined,
  id: string,
) {
  const option = result?.configOptions?.find((item) => item.id === id)
  if (option?.type !== "select") return []
  return option.options.flatMap((entry) => ("value" in entry ? [entry.value] : entry.options.map((item) => item.value)))
}
