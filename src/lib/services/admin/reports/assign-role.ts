import { baseApi } from "../../baseApi";

export interface AssignRoleRequest {
  userId: string;
  roleName: string;
}

export const assignRoleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    assignRole: builder.mutation<void, AssignRoleRequest>({
      query: (data) => ({
        url: `roles/assign-role`,
        method: 'PUT',
        body: data
      }),
      invalidatesTags: [
        {type: 'UserRoles'}
      ],
    }),
  }),
});

export const { useAssignRoleMutation } = assignRoleApi;