// lib/services/admin/createNewUser-admin.ts
import { baseApi } from "../baseApi"

export interface CreateUserRequest {
  first_name: string
  last_name: string
  username: string
  gender: "MALE" | "FEMALE" | "OTHER"
  password: string
  confirmed_password: string
  email: string
}

export interface CreateUserResponse {
  first_name: string
  last_name: string
  email: string
  username: string
}

export const createUserApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createNewUser: builder.mutation<CreateUserResponse, CreateUserRequest>({
      query: (body) => {
        console.log("🔵 Sending registration payload:", body)
        return {
          url: "auth/register",
          method: "POST",
          body,
        }
      },
      invalidatesTags: ["Users"],
      async onQueryStarted(args, { queryFulfilled }) {
        try {
          await queryFulfilled
          console.log("✅ User created successfully")
        } catch (error: any) {
          console.error("❌ Registration error:", {
            status: error.error?.status,
            data: error.error?.data,
            message: error.error?.data?.message || error.error?.data?.error,
          })
        }
      },
    }),
  }),
})

export const { useCreateNewUserMutation } = createUserApi