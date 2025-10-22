import { baseApi } from "../baseApi";

export interface EditUserRequest {
  gender?: "MALE" | "FEMALE" | "OTHER";
  dob?: string;
  bio?: string;
  location?: string;
  website?: string;
  github?: string;
  linkedin?: string;
  image_url?: string;
}

export interface UserResponse {
  username: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string;
  bio: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  image_url: string;
  status: "PENDING" | "ACTIVE" | "SUSPENDED" | "BANNED";
  role: "ADMIN" | "CREATOR" | "USER";
}

export const editUserApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    editUser: builder.mutation<UserResponse, { username: string; data: EditUserRequest }>({
      query: ({ username, data }) => ({
        url: `/users/update/${username}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const { useEditUserMutation } = editUserApi;
