import { baseApi } from "../baseApi";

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

export const userAdminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<UserResponse[], void>({
      query: () => ({
        url: `users`,
        method: 'GET',
      }),
      providesTags: ['Users'],
    }),
  }),
});

export const { useGetAllUsersQuery } = userAdminApi;