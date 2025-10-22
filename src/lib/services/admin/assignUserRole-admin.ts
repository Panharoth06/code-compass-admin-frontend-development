import { baseApi } from "../baseApi"

export interface AssignRoleRequest {
  username: string
}

export interface AssignRoleResponse {
  username: string
  status: "PENDING" | "ALLOWED" | "REJECTED"
  description: string | null
  rank: number | null
  stars: number
  level: "CODE_NEWBORN" | "CODE_EXPLORER" | "CODE_MASTER" | "CODE_LEGEND"
}

export const assignRoleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    assignCreatorRole: builder.mutation<AssignRoleResponse, AssignRoleRequest>({
      query: (body) => ({
        url: "creator-requests",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["CreatorRequests"],
    }),
  }),
})

export const { useAssignCreatorRoleMutation } = assignRoleApi
