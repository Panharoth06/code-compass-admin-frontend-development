import { baseApi } from "../../baseApi"

export const badgeAdminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllBadges: builder.query({
      query: () => ({
        url: "badges",
        method: "GET",
      }),
      providesTags: ["Badges"],
    }),

    getUnverifiedBadges: builder.query({
      query: () => ({
        url: "badges/unverified",
        method: "GET",
      }),
      providesTags: ["Badges"],
    }),

    createBadge: builder.mutation({
      query: (body) => ({
        url: "badges",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Badges"],
    }),

    updateBadge: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `badges/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Badges"],
    }),

    verifyBadge: builder.mutation({
      query: ({ id, verified = true }) => ({
        url: `badges/${id}/verification`,
        method: "PUT",
        params: { verified },
      }),
      invalidatesTags: ["Badges"],
    }),

    rejectBadge: builder.mutation({
      query: (badgeId) => ({
        url: `badges/${badgeId}/rejection`,
        method: "PUT",
      }),
      invalidatesTags: ["Badges"],
    }),

    deleteBadge: builder.mutation({
      query: (id) => ({
        url: `badges/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Badges"],
    }),

    addBadgeToPackage: builder.mutation({
      query: (body) => ({
        url: "badges/add-to-package",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Badges"],
    }),
  }),
})

export const {
  useGetAllBadgesQuery,
  useGetUnverifiedBadgesQuery,
  useCreateBadgeMutation,
  useUpdateBadgeMutation,
  useVerifyBadgeMutation,
  useRejectBadgeMutation,
  useDeleteBadgeMutation,
  useAddBadgeToPackageMutation,
} = badgeAdminApi
