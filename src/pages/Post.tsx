import { PostForm } from "@/components/PostForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetAllAuthorsQuery } from "@/store/apislice";
import { useGetAllCategoriesQuery } from "@/store/categoryApi";
import { useDeletePostMutation, useGetAllPostsQuery } from "@/store/postApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Post() {
  const navigate = useNavigate();
  const [category_id, setCategoryId] = useState(0);
  const [author_id, setAuthorId] = useState(0);

  const { data: authorData } = useGetAllAuthorsQuery();
  const { data: categoryData } = useGetAllCategoriesQuery();
  const { data, isLoading } = useGetAllPostsQuery({ category_id, author_id });
  const [deletePost] = useDeletePostMutation();

  const handleDelete = async (post_id: number) => {
    await deletePost(post_id).unwrap();
    toast.success("Post deleted 🗑️");
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Posts</CardTitle>
          <PostForm />
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={author_id > 0 ? author_id.toString() : ""}
            onValueChange={(value) => setAuthorId(parseInt(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select an author" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0" >All Authors</SelectItem>
              {authorData?.data?.authors?.map((i) => (
                <SelectItem key={i.author_id} value={i.author_id.toString()}>
                  {i.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={category_id > 0 ? category_id.toString() : ""}
            onValueChange={(value) => setCategoryId(parseInt(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0" >All Categories</SelectItem>
              {categoryData?.data?.categories?.map((i) => (
                <SelectItem key={i.category_id} value={i.category_id.toString()}>
                  {i.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          "Loading..."
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="w-[160px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.data.posts.map((p) => (
                <TableRow key={p.post_id}>
                  <TableCell 
                    className="text-blue-600 cursor-pointer"
                    onClick={() => navigate(`/posts/${p.post_id}`)}
                  >
                    {p.title}
                  </TableCell>
                  <TableCell>{p.Author?.name}</TableCell>
                  <TableCell>{p.Category?.name}</TableCell>
                  <TableCell className="flex gap-2">
                    <PostForm title="Edit" item={p} />
                    {/* Delete confirmation */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          Delete
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Delete this post?</DialogTitle>
                        </DialogHeader>
                        <p className="text-sm text-muted-foreground">
                          This action cannot be undone.
                        </p>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button variant="secondary">Cancel</Button>
                          </DialogClose>

                          <DialogClose asChild>
                            <Button
                              variant="destructive"
                              onClick={() => handleDelete(p.post_id)}
                            >
                              Confirm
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
  );
}