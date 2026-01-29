import type { TDeleteRes, TModelRes, TComment } from "@/types";
import { apiSlice } from "./apislice";

export const commentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createComment: builder.mutation<
      TModelRes<{ comment: TComment }>,
      Partial<TComment>
    >({
      query: ({ post_id, content }) => ({
        url: "/comments",
        method: "POST",
        body: { post_id, content },
      }),
      invalidatesTags: ["Comment"],
    }),

    updateComment: builder.mutation<
      TModelRes<{ post: TComment }>,
      Partial<TComment>
    >({
      query: ({ comment_id, content }) => ({
        url: `/comments/${comment_id}`,
        method: "PATCH",
        body: { content },
      }),
      invalidatesTags: ["Comment"],
    }),

    deleteComment: builder.mutation<TDeleteRes, number>({
      query: (comment_id) => ({
        url: `/comments/${comment_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Comment"],
    }),

    getAllComments: builder.query<TModelRes<{ comments: TComment[] }>, void>({
      query: () => ({
        url: `/comments`,
        method: "GET",
      }),
      providesTags: ["Comment"],
    }),
  }),
});

export const {
    useCreateCommentMutation,
    useUpdateCommentMutation,
    useDeleteCommentMutation,
    useGetAllCommentsQuery,
} = commentApi;