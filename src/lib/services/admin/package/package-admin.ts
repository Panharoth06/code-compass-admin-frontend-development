import { baseApi } from "../../baseApi"

export const packageAdminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllPackages: builder.query({
      query: () => ({
        url: `packages`,
        method: "GET",
      }),
      providesTags: ["Packages"],
    }),

    getUnverifiedPackages: builder.query({
      query: () => ({
        url: `packages/unverified`,
        method: "GET",
      }),
      providesTags: ["Packages"],
    }),

    // NEW: Add endpoint to fetch rejected packages
    getRejectedPackages: builder.query({
      query: () => ({
        url: `packages/rejected`,
        method: "GET",
      }),
      providesTags: ["Packages"],
    }),

    getMyPackages: builder.query({
      query: () => ({
        url: `packages/me`,
        method: "GET",
      }),
      providesTags: ["Packages"],
    }),

    createPackage: builder.mutation({
      query: (data) => ({
        url: `packages`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Packages"],
    }),

    verifyPackage: builder.mutation({
      query: ({ id, verified = true }) => ({
        url: `packages/${id}/verification`,
        method: "PUT",
        params: { verified },
      }),
      invalidatesTags: ["Packages"],
    }),

    rejectPackage: builder.mutation({
      query: (id) => ({
        url: `packages/${id}/rejection`,
        method: "PUT",
      }),
      invalidatesTags: ["Packages"],
    }),

    addProblemsToPackage: builder.mutation({
      query: (data) => ({
        url: `packages/add-problems`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Packages"],
    }),
  }),
})

export const {
  useGetAllPackagesQuery,
  useGetUnverifiedPackagesQuery,
  useGetRejectedPackagesQuery,
  useGetMyPackagesQuery,
  useCreatePackageMutation,
  useVerifyPackageMutation,
  useRejectPackageMutation,
  useAddProblemsToPackageMutation,
} = packageAdminApi