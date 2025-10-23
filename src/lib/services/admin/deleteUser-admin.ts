// import { baseApi } from "../baseApi";

// interface DeleteUserResponse {
//   success: boolean;
//   message: string;
//   data?: {
//     id: string;
//     username: string;
//   };
// }

// export const deleteUserApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     deleteUser: builder.mutation<DeleteUserResponse, string>({
//       query: (userId) => ({
//         url: `/users/delete/elastic/${userId}`,
//         method: 'DELETE',
//       }),
//       invalidatesTags: ['Users'],
//     }),
//   }),
// });

// export const { useDeleteUserMutation } = deleteUserApi;