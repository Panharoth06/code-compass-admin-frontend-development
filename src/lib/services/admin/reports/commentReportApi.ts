// // src/api/commentReportApi.ts
// import { baseApi } from "../../baseApi";

// export interface CommentReport {
//   reason: string;
//   createAt: string;
//   status: string;
//   commentId: number;
//   problemId: number;
//   username: string;
// }

// export interface ChangeCommentStatusRequest {
//   id: number;
//   status: "PENDING" | "PUBLIC" | "HIDE";
// }

// export const commentReportApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // GET all comment reports
//     getCommentReports: builder.query<CommentReport[], void>({
//       query: () => ({
//         url: 'comments/get-report',
//         method: 'GET',
//       }),
//       providesTags: ['Report'],
//     }),

//     // PUT change comment status
//     changeCommentStatus: builder.mutation<{status: string}, ChangeCommentStatusRequest>({
//       query: (body) => ({
//         url: 'comments/change-status',
//         method: 'PUT',
//         body,
//       }),
//       invalidatesTags: ['Report', 'Comments'],
//     }),
//   }),
// });

// export const {
//   useGetCommentReportsQuery,
//   useChangeCommentStatusMutation,
// } = commentReportApi;


import { baseApi } from "../../baseApi"

export interface CommentReport {
  reason: string
  createAt: string
  status: string
  commentId: number
  problemId: number
  username: string // This is the REPORTER username
  commentOwner?: string // This should be the comment OWNER username (fetched separately)
}

export interface ChangeCommentStatusRequest {
  id: number
  status: "PENDING" | "PUBLIC" | "HIDE"
}

export interface BanUserRequest {
  username: string
}

export interface BanUserResponse {
  message: string
}

export interface CommentDetail {
  id: number
  comment: string
  commentAt: string
  isDeleted: boolean
  username: string // This is the comment OWNER username
  problemId: number
  isBanned?: boolean // Add this to track if user is banned
}

export const commentReportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET all comment reports
    getCommentReports: builder.query<CommentReport[], void>({
      query: () => ({
        url: "comments/get-report",
        method: "GET",
      }),
      providesTags: ["Report"],
    }),

    // GET comment details by ID
    // IMPORTANT: This should return the comment owner's username, NOT the current user
    // AND it should include isBanned status if available
    getCommentDetail: builder.query<CommentDetail, number>({
      query: (commentId) => ({
        url: `comments/${commentId}`,
        method: "GET",
      }),
    }),

    // PUT change comment status
    changeCommentStatus: builder.mutation<{ status: string }, ChangeCommentStatusRequest>({
      query: (body) => ({
        url: "comments/change-status",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Report", "Comments"],
    }),

    // PUT ban user from commenting
    banCommentUser: builder.mutation<BanUserResponse, BanUserRequest>({
      query: ({ username }) => ({
        url: `comments/${username}/banned`,
        method: "PUT",
      }),
      invalidatesTags: ["Report", "Comments"],
    }),

    // PUT allow user to comment again
    allowCommentUser: builder.mutation<BanUserResponse, BanUserRequest>({
      query: ({ username }) => ({
        url: `comments/${username}/allowed`,
        method: "PUT",
      }),
      invalidatesTags: ["Report", "Comments"],
    }),
  }),
})

export const {
  useGetCommentReportsQuery,
  useChangeCommentStatusMutation,
  useBanCommentUserMutation,
  useAllowCommentUserMutation,
  useGetCommentDetailQuery,
} = commentReportApi