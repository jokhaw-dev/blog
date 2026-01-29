import type { TAuthor, TDeleteRes, TModelRes } from "../types";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  tagTypes: ["Author", "Category", "Post", "Comment"],
  endpoints: (builder) => ({
    createAuthor: builder.mutation<
      TModelRes<{ author: TAuthor }>, 
      Partial<TAuthor>
    >({
      query: ({ name, email, address }) => ({
        url: "/authors",
        method: "POST",
        body: { name, email, address },
      }),
      invalidatesTags: ["Author"],
    }),

    updateAuthor: builder.mutation<
      TModelRes<{ author: TAuthor }>, 
      Partial<TAuthor>
    >({
      query: ({ author_id, name, email, address }) => ({
        url: `/authors/${author_id}`,
        method: "PATCH",
        body: { name, email, address },
      }),
      invalidatesTags: ["Author"],
    }),

    deleteAuthor: builder.mutation<
      TDeleteRes, 
      number
    >({
      query: (author_id) => ({
        url: `/authors/${author_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Author"],
    }),

    getAllAuthors: builder.query<
      TModelRes<{ authors: TAuthor[] }>, 
      void
    >({
      query: () => ({
        url: "/authors",
        method: "GET",
      }),
      providesTags: ["Author"],
    }),

    getOneAuthor: builder.query<
      TModelRes<{ author: TAuthor }>, 
      number
    >({
      query: (author_id) => ({
        url: `/authors/${author_id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateAuthorMutation,
  useUpdateAuthorMutation,
  useDeleteAuthorMutation,
  useGetAllAuthorsQuery,
  useGetOneAuthorQuery,
} = apiSlice;