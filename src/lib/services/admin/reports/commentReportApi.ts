// src/api/commentReportApi.ts
import { baseApi } from "../../baseApi";

export interface CommentReport {
  reason: string;
  createAt: string;
  status: string;
  commentId: number;
  problemId: number;
  username: string;
}

export interface ChangeCommentStatusRequest {
  id: number;
  status: "PENDING" | "PUBLIC" | "HIDE";
}

export const commentReportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET all comment reports
    getCommentReports: builder.query<CommentReport[], void>({
      query: () => ({
        url: 'comments/get-report',
        method: 'GET',
      }),
      providesTags: ['Report'],
    }),

    // PUT change comment status
    changeCommentStatus: builder.mutation<{status: string}, ChangeCommentStatusRequest>({
      query: (body) => ({
        url: 'comments/change-status',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Report', 'Comments'],
    }),
  }),
});

export const {
  useGetCommentReportsQuery,
  useChangeCommentStatusMutation,
} = commentReportApi;