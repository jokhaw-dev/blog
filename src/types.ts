export type TAuthor = {
    author_id: number;
    name: string;
    email: string;
    address: string;
    createdAt: string;
    updatedAt: string;
}

export type TCategory = {
    category_id: number;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export type TPost = {
    post_id: number;
    category_id: number;
    author_id: number;
    title: string;
    content: string;
    date: string;
    createdAt: string;
    updatedAt: string;

    Author?: TAuthor;
    Category?: TCategory;
    Comments?: TComment[];
}

export type TComment = {
    comment_id: number;
    post_id: number;
    content: string;
    date: string;
    createdAt: string;
    updatedAt: string;

    Post?: TPost;
}

export type TModelRes<T> = {
    status: string;
    data: T
}

export type TDeleteRes = {
    status: string;
    message: string;
}