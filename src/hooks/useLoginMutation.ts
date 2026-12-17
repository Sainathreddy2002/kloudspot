import { useMutation } from '@tanstack/react-query'
import { loginErrorMessage, loginMutation } from '../mutations'

type UseLoginMutationOptions = {
  onSuccess: (token: string, email: string) => void
}

export function useLoginMutation({ onSuccess }: UseLoginMutationOptions) {
  const mutation = useMutation({
    ...loginMutation(),
    onSuccess: (token, variables) => onSuccess(token, variables.email),
  })

  return {
    ...mutation,
    errorMessage: (fallback: string) =>
      mutation.isError ? loginErrorMessage(mutation.error, fallback) : null,
  }
}
