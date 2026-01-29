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
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  useCreateAuthorMutation, 
  useDeleteAuthorMutation,
  useGetAllAuthorsQuery,
  useUpdateAuthorMutation 
} from "@/store/apislice";
import { toast } from "sonner";
import { PlusCircle, Trash2, Edit } from "lucide-react";

export default function Author() {
  const { data, isLoading } = useGetAllAuthorsQuery();
  const [createAuthor] = useCreateAuthorMutation();
  const [updateAuthor] = useUpdateAuthorMutation();
  const [deleteAuthor] = useDeleteAuthorMutation();

  // Dialog States
  const [isOpen, setIsOpen] = useState(false); // Form ပွင့်/ပိတ်
  const [isDeleteOpen, setIsDeleteOpen] = useState(false); // Delete Confirm ပွင့်/ပိတ်
  
  // Selection States
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setAddress("");
    setEditingId(null);
    setIsOpen(false);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await updateAuthor({ author_id: editingId, name, email, address }).unwrap();
        toast.success("Author updated successfully ✅");
      } else {
        await createAuthor({ name, email, address }).unwrap();
        toast.success("Author created successfully 🎉");
      }
      resetForm();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (author: any) => {
    setEditingId(author.author_id);
    setName(author.name);
    setEmail(author.email);
    setAddress(author.address);
    setIsOpen(true);
  };

  // Delete ကို အတည်ပြုတဲ့ function
  const confirmDelete = async () => {
    if (deleteId) {
      try {
        await deleteAuthor(deleteId).unwrap();
        toast.success("Author deleted 🗑️");
        setIsDeleteOpen(false);
        setDeleteId(null);
      } catch {
        toast.error("Failed to delete author");
      }
    }
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold italic text-primary">Author Management</h2>
        <Button onClick={() => { resetForm(); setIsOpen(true); }}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Author
        </Button>
      </div>

      {/* --- 1. Create/Update Form Dialog --- */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Author Information" : "Create New Author"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" />
            <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Physical Address" />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={resetForm}>Cancel</Button>
            <Button onClick={handleSubmit}>{editingId ? "Update" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- 2. Delete Confirmation Dialog --- */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="text-destructive">Are you absolutely sure?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This action cannot be undone. This will permanently delete the author from the database.
          </p>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Confirm Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- List Table --- */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="text-center py-10 animate-pulse">Loading data...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data.authors.map((a: any) => (
                  <TableRow key={a.author_id} className="hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium">{a.name}</TableCell>
                    <TableCell>{a.email}</TableCell>
                    <TableCell>{a.address}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button size="icon" variant="ghost" onClick={() => handleEdit(a)}>
                        <Edit className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => {
                          setDeleteId(a.author_id);
                          setIsDeleteOpen(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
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