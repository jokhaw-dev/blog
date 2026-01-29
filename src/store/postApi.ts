import type { TDeleteRes, TModelRes, TPost } from "@/types";
import { apiSlice } from "./apislice";

export const postApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPost: builder.mutation<
      TModelRes<{ post: TPost }>,
      Partial<TPost>
    >({
      query: ({ category_id, author_id, title, content }) => ({
        url: "/posts",
        method: "POST",
        body: { category_id, author_id, title, content },
      }),
      invalidatesTags: ["Post"],
    }),

    updatePost: builder.mutation<
      TModelRes<{ post: TPost }>,
      Partial<TPost>
    >({
      query: ({ post_id, category_id, title, content }) => ({
        url: `/posts/${post_id}`,
        method: "PATCH",
        body: { category_id, title, content },
      }),
      invalidatesTags: ["Post"],
    }),

    deletePost: builder.mutation<TDeleteRes, number>({
      query: (post_id) => ({
        url: `/posts/${post_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Post"],
    }),

    getAllPosts: builder.query<TModelRes<{ posts: TPost[] }>, { category_id?: number, author_id?: number }>({
      query: ({ category_id, author_id }) => ({
        url: `/posts?category_id=${category_id}&author_id=${author_id}`,
        method: "GET",
      }),
      providesTags: ["Post"],
    }),

    getOnePost: builder.query<TModelRes<{ post: TPost }>, number>({
      query: (post_id) => ({
        url: `/posts/${post_id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
    useCreatePostMutation,
    useUpdatePostMutation,
    useDeletePostMutation,
    useGetAllPostsQuery,
    useGetOnePostQuery,
} = postApi;