import type { TCategory, TDeleteRes, TModelRes } from "@/types";
import { apiSlice } from "./apislice";

export const categoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createCategory: builder.mutation<
      TModelRes<{ category: TCategory }>,
      Partial<TCategory>
    >({
      query: ({ name, description }) => ({
        url: "/categories",
        method: "POST",
        body: { name, description },
      }),
      invalidatesTags: ["Category"],
    }),

    updateCategory: builder.mutation<
      TModelRes<{ category: TCategory }>,
      Partial<TCategory>
    >({
      query: ({ category_id, name, description }) => ({
        url: `/categories/${category_id}`,
        method: "PATCH",
        body: { name, description },
      }),
      invalidatesTags: ["Category"],
    }),

    deleteCategory: builder.mutation<TDeleteRes, number>({
      query: (category_id) => ({
        url: `/categories/${category_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),

    getAllCategories: builder.query<TModelRes<{ categories: TCategory[] }>, void>({
      query: () => ({
        url: "/categories",
        method: "GET",
      }),
      providesTags: ["Category"],
    }),

    getOneCategory: builder.query<TModelRes<{ category: TCategory }>, number>({
      query: (category_id) => ({
        url: `/categories/${category_id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
    useCreateCategoryMutation,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation,
    useGetAllCategoriesQuery,
    useGetOneCategoryQuery,
} = categoryApi;