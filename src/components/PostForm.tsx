import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { TPost } from "@/types";
import { Textarea } from "./ui/textarea";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useGetAllCategoriesQuery } from "@/store/categoryApi";
import { useGetAllAuthorsQuery } from "@/store/apislice";
import { useCreatePostMutation, useUpdatePostMutation } from "@/store/postApi";
import { toast } from "sonner";

type Props = {
  title?: string;
  item?: TPost;
};

export function PostForm({ title, item }: Props) {
  const initialValues = {
    category_id: "",
    author_id: "",
    title: "",
    content: "",
  };
  const [values, setValues] = useState(initialValues);
  const { data: categoryData } = useGetAllCategoriesQuery();
  const { data: authorData } = useGetAllAuthorsQuery();
  const [createPost] = useCreatePostMutation();
  const [updatePost] = useUpdatePostMutation();

  useEffect(() => {
    if (item?.post_id) {
      setValues({
        category_id: item?.category_id?.toString(),
        author_id: item?.author_id?.toString(),
        title: item.title,
        content: item.content,
      });
    }
  }, [item]);

  const handleSubmit = async () => {
    try {
      if (item?.post_id) {
        await updatePost({
          post_id: item.post_id,
          title: values.title,
          content: values.content,
          category_id: parseInt(values.category_id),
          author_id: parseInt(values.author_id),
        }).unwrap();
        toast.success("Post updated successfully!");
      } else {
        await createPost({
          title: values.title,
          content: values.content,
          category_id: parseInt(values.category_id),
          author_id: parseInt(values.author_id),
        }).unwrap();
        toast.success("Post created successfully!");
      }
      setValues(initialValues);
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant={item ? "outline" : "default"}>
            {title ?? "New Post"}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{item ? "Edit Post" : "New Post"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label>Author</Label>

              <Select
                value={values.author_id}
                onValueChange={(value) =>
                  setValues({ ...values, author_id: value })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an author" />
                </SelectTrigger>
                <SelectContent>
                  {authorData?.data?.authors?.map((i) => (
                    <SelectItem
                      key={i.author_id}
                      value={i.author_id.toString()}
                    >
                      {i.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label>Category</Label>
              <Select
                value={values.category_id}
                onValueChange={(value) =>
                  setValues({ ...values, category_id: value })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categoryData?.data?.categories?.map((i) => (
                    <SelectItem
                      key={i.category_id}
                      value={i.category_id.toString()}
                    >
                      {i.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={values.title}
                onChange={(e) =>
                  setValues({ ...values, title: e.target.value })
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                value={values.content}
                onChange={(e) =>
                  setValues({ ...values, content: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSubmit} type="submit">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}