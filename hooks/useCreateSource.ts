import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { toast } from "@/components/ui/toast"
interface UseCreateSourceProps {
  onClose?: () => void
}

export function useCreateSource({
  onClose
}: UseCreateSourceProps = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await axios.post("/api/sources", formData)
      return data
    },

    onSuccess: async (data) => {
      toast.add({ title: data.message })

      await queryClient.invalidateQueries({
        queryKey: ["sources"],
      })

      onClose?.()
    },

    onError: (error: any) => {
      toast.add({
        title: error.response?.data?.error ?? "Something went wrong",
      })
    },
  })
}