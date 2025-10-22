import { baseApi } from "../baseApi"

export interface CreatorRequestResponse {
  username: string
  status: "PENDING" | "ALLOWED" | "REJECTED"
  description: string | null
  rank: number | null
  stars: number
  level: "CODE_NEWBORN" | "CODE_EXPLORER" | "CODE_MASTER" | "CODE_LEGEND"
}

export const creatorRequestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCreatorRequests: builder.query<CreatorRequestResponse[], void>({
      query: () => ({
        url: "creator-requests",
        method: "GET",
      }),
      providesTags: ["CreatorRequests"],
    }),
  }),
})

export const { useGetAllCreatorRequestsQuery } = creatorRequestApi
