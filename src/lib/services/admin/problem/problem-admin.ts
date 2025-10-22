import { baseApi } from "../../baseApi"

export const problemAdminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllProblems: builder.query({
      query: () => ({
        url: `problems`,
        method: "GET",
      }),
      providesTags: ["Problems"],
    }),

    getUnverifiedProblems: builder.query({
      query: ({ page = 0, size = 100 } = {}) => ({
        url: `problems/unverified`,
        method: "GET",
        params: { page, size },
      }),
      providesTags: ["Problems"],
    }),

    getMyProblems: builder.query({
      query: () => ({
        url: `problems/me`,
        method: "GET",
      }),
      providesTags: ["Problems"],
    }),

    verifyProblem: builder.mutation({
      query: ({ problemId, verified = true }) => ({
        url: `problems/${problemId}/verification`,
        method: "PUT",
        params: { verified },
      }),
      invalidatesTags: ["Problems"],
    }),

    rejectProblem: builder.mutation({
      query: (problemId) => ({
        url: `problems/${problemId}/rejection`,
        method: "PUT",
      }),
      invalidatesTags: ["Problems"],
    }),

    deleteProblem: builder.mutation({
      query: (problemId) => ({
        url: `problems/${problemId}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["Problems"],
    }),
  }),
})

export const {
  useGetAllProblemsQuery,
  useGetUnverifiedProblemsQuery,
  useGetMyProblemsQuery,
  useVerifyProblemMutation,
  useRejectProblemMutation,
  useDeleteProblemMutation,
} = problemAdminApi
