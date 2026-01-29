import { useState } from "react";
import { useGetOnePostQuery } from "@/store/postApi";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, User, MessageCircle, Trash2, Pencil, Send, X } from "lucide-react";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useUpdateCommentMutation,
} from "@/store/commentApi";

function PostDetail() {
  const { id } = useParams();
  const { isLoading, error, data, refetch } = useGetOnePostQuery(parseInt(id!));

  const [createComment, { isLoading: creating }] = useCreateCommentMutation();
  const [updateComment, { isLoading: updating }] = useUpdateCommentMutation();
  const [deleteComment, { isLoading: deleting }] = useDeleteCommentMutation();

  const [newComment, setNewComment] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState("");

  const post = data?.data?.post;

  /* -------------------- Loading Skeleton -------------------- */
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-5 w-32" />
        <div className="flex gap-4 items-center">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-4 w-40" />
        </div>
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!isLoading && error) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-red-500 font-medium">Failed to load post.</p>
      </div>
    );
  }

  if (!post) return null;

  /* -------------------- Handlers -------------------- */

  const handleCreate = async () => {
    if (!newComment.trim()) return;

    await createComment({
      post_id: post.post_id,
      content: newComment,
    }).unwrap();

    setNewComment("");
    refetch();
  };

  const handleUpdate = async (comment_id: number) => {
    if (!editContent.trim()) return;

    await updateComment({
      comment_id,
      content: editContent,
    }).unwrap();

    setEditId(null);
    setEditContent("");
    refetch();
  };

  const handleDelete = async (comment_id: number) => {
    await deleteComment(comment_id).unwrap();
    refetch();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">

      {/* -------------------- Header -------------------- */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold leading-tight">{post.title}</h1>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {post.Category && (
            <Badge variant="secondary">{post.Category.name}</Badge>
          )}

          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{new Date(post.date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* -------------------- Author Card -------------------- */}
      {post.Author && (
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <Avatar>
              <AvatarFallback>
                {post.Author.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <p className="font-semibold flex items-center gap-2">
                <User size={14} />
                {post.Author.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {post.Author.email}
              </p>
              <p className="text-xs text-muted-foreground">
                {post.Author.address}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* -------------------- Post Content -------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-foreground whitespace-pre-line">
            {post.content}
          </div>
        </CardContent>
      </Card>

      {/* -------------------- Create Comment -------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>Add Comment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder="Write your comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <Button onClick={handleCreate} disabled={creating}>
            <Send size={16} className="mr-2" />
            {creating ? "Posting..." : "Post Comment"}
          </Button>
        </CardContent>
      </Card>

      {/* -------------------- Comments Section -------------------- */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageCircle size={18} />
          <h2 className="text-xl font-semibold">
            Comments ({post.Comments?.length || 0})
          </h2>
        </div>

        <Separator />

        {post.Comments && post.Comments.length > 0 ? (
          <div className="space-y-4">
            {post.Comments.map((comment) => (
              <Card key={comment.comment_id}>
                <CardContent className="p-4 space-y-3">

                  {/* -------- View Mode -------- */}
                  {editId !== comment.comment_id ? (
                    <>
                      <p className="text-sm whitespace-pre-line">
                        {comment.content}
                      </p>

                      <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">
                          {new Date(comment.date).toLocaleString()}
                        </p>

                        <div className="flex gap-2">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setEditId(comment.comment_id);
                              setEditContent(comment.content);
                            }}
                          >
                            <Pencil size={16} />
                          </Button>

                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleDelete(comment.comment_id)}
                            disabled={deleting}
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* -------- Edit Mode -------- */
                    <div className="space-y-2">
                      <Textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleUpdate(comment.comment_id)}
                          disabled={updating}
                        >
                          Save
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditId(null);
                            setEditContent("");
                          }}
                        >
                          <X size={14} className="mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No comments yet.</p>
        )}
      </div>
    </div>
  );
}

export default PostDetail;