import { baseApi } from "../../baseApi";

export interface CreatorRequestResponse {
  username: string;
  status: string;
  description: string;
  rank: number;
  stars: number;
  level: string;
}

export interface UpdateCreatorRequestRequest {
  username: string;
}

export const creatorRequestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateCreatorRequest: builder.mutation<CreatorRequestResponse, UpdateCreatorRequestRequest>({
      query: (data) => ({
        url: `creator-requests`,
        method: 'PATCH',
        body: data
      }),
      invalidatesTags: () => [
        {type: 'CreatorRequests'}
      ],
    }),
  }),
});

export const { useUpdateCreatorRequestMutation } = creatorRequestApi;