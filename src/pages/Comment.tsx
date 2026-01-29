import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import type { TComment } from "@/types";
import { 
  useCreateCommentMutation, 
  useDeleteCommentMutation, 
  useGetAllCommentsQuery, 
  useUpdateCommentMutation 
} from "@/store/commentApi";

export default function CommentManager() {
  const { data, isLoading } = useGetAllCommentsQuery();
  const [createComment] = useCreateCommentMutation();
  const [updateComment] = useUpdateCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  // state management
  const [editingId, setEditingId] = useState<number | null>(null);
  const [post_id, setPost_id] = useState<number | string>("");
  const [content, setContent] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setPost_id("");
    setContent("");
  };

  const handleSubmit = async () => {
    if (!content || !post_id) return toast.error("Please fill all fields");

    try {
      if (editingId) {
        await updateComment({
          comment_id: editingId,
          content,
        }).unwrap();
        toast.success("Comment updated successfully ✅");
      } else {
        await createComment({ 
          post_id: Number(post_id), 
          content 
        }).unwrap();
        toast.success("Comment added successfully 🎉");
      }
      resetForm();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (comment: TComment) => {
    setEditingId(comment.comment_id); // API model ပေါ်မူတည်ပြီး comment_id သို့ id ဖြစ်နိုင်သည်
    setPost_id(comment.post_id);
    setContent(comment.content);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteComment(id).unwrap();
      toast.success("Comment deleted 🗑️");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-6 p-4">
      {/* Create / Update Form */}
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Update Comment" : "Add New Comment"}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-3">
          {!editingId && (
            <Input
              type="number"
              placeholder="Post ID"
              value={post_id}
              onChange={(e) => setPost_id(e.target.value)}
              className="md:w-32"
            />
          )}
          <Input
            placeholder="Write your comment..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              {editingId ? "Update" : "Post"}
            </button>
            {editingId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* List Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Comments</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-4">Loading comments...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Post ID</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead className="w-40 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data.comments.map((c) => (
                  <TableRow key={c.comment_id}>
                    <TableCell className="font-medium">#{c.post_id}</TableCell>
                    <TableCell className="max-w-xs truncate">{c.content}</TableCell>
                    <TableCell className="text-right flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(c)}
                      >
                        Edit
                      </Button>
                      
                      {/* Delete Dialog */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="destructive">
                            Delete
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Are you sure?</DialogTitle>
                          </DialogHeader>
                          <p className="text-sm text-muted-foreground">
                            This will permanently delete this comment.
                          </p>
                          <DialogFooter className="mt-4">
                            <DialogClose asChild>
                              <Button variant="secondary">Cancel</Button>
                            </DialogClose>
                            <DialogClose asChild>
                              <Button
                                variant="destructive"
                                onClick={() => handleDelete(c.comment_id)}
                              >
                                Confirm Delete
                              </Button>
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}