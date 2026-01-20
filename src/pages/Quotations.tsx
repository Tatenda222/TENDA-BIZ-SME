import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Download, Send, FileText, Pencil, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface QuotationItem {
  description: string;
  quantity: number;
  price: number;
}

interface Quotation {
  id: string;
  client: string;
  email: string;
  amount: number;
  status: "Draft" | "Sent" | "Accepted" | "Expired";
  date: string;
  validUntil: string;
  items: QuotationItem[];
}

const Quotations = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState<Quotation | null>(null);
  const { toast } = useToast();

  const initialQuotations: Quotation[] = [
    {
      id: "QUO-001",
      client: "Acme Corp",
      email: "contact@acme.com",
      amount: 7500,
      status: "Sent",
      date: "2025-10-22",
      validUntil: "2025-11-22",
      items: [{ description: "Website Redesign", quantity: 1, price: 7500 }],
    },
    {
      id: "QUO-002",
      client: "TechStart Ltd",
      email: "hello@techstart.com",
      amount: 4200,
      status: "Accepted",
      date: "2025-10-21",
      validUntil: "2025-11-21",
      items: [{ description: "SEO Services", quantity: 1, price: 4200 }],
    },
  ];

  const [quotations, setQuotations] = useState<Quotation[]>(() => {
    const saved = localStorage.getItem("quotations");
    return saved ? JSON.parse(saved) : initialQuotations;
  });

  const [formData, setFormData] = useState({
    client: "",
    email: "",
    status: "Draft" as Quotation["status"],
    date: new Date().toISOString().split("T")[0],
    validUntil: "",
    items: [{ description: "", quantity: 1, price: 0 }],
  });

  useEffect(() => {
    localStorage.setItem("quotations", JSON.stringify(quotations));
  }, [quotations]);

  const filteredQuotations = quotations.filter((quote) => {
    const matchesSearch =
      quote.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = formData.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

    if (editingQuotation) {
      setQuotations(
        quotations.map((quo) =>
          quo.id === editingQuotation.id
            ? { ...formData, id: quo.id, amount }
            : quo
        )
      );
      toast({ title: "Quotation updated successfully" });
    } else {
      const newQuotation: Quotation = {
        ...formData,
        id: `QUO-${String(quotations.length + 1).padStart(3, "0")}`,
        amount,
      };
      setQuotations([...quotations, newQuotation]);
      toast({ title: "Quotation created successfully" });
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setQuotations(quotations.filter((quo) => quo.id !== id));
    toast({ title: "Quotation deleted" });
  };

  const handleEdit = (quotation: Quotation) => {
    setEditingQuotation(quotation);
    setFormData({
      client: quotation.client,
      email: quotation.email,
      status: quotation.status,
      date: quotation.date,
      validUntil: quotation.validUntil,
      items: quotation.items,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      client: "",
      email: "",
      status: "Draft",
      date: new Date().toISOString().split("T")[0],
      validUntil: "",
      items: [{ description: "", quantity: 1, price: 0 }],
    });
    setEditingQuotation(null);
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: "", quantity: 1, price: 0 }],
    });
  };

  const removeItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const handleConvertToInvoice = (quoteId: string) => {
    toast({
      title: "Converted to Invoice",
      description: `Quotation ${quoteId} has been converted to an invoice`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Quotations</h1>
            <p className="text-muted-foreground mt-1">Create and manage your business quotes</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Create Quotation
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingQuotation ? "Edit" : "Create"} Quotation</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Client Name</Label>
                    <Input
                      required
                      value={formData.client}
                      onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Date</Label>
                    <Input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Valid Until</Label>
                    <Input
                      type="date"
                      required
                      value={formData.validUntil}
                      onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Select value={formData.status} onValueChange={(value: Quotation["status"]) => setFormData({ ...formData, status: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Draft">Draft</SelectItem>
                        <SelectItem value="Sent">Sent</SelectItem>
                        <SelectItem value="Accepted">Accepted</SelectItem>
                        <SelectItem value="Expired">Expired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Items</Label>
                  {formData.items.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2">
                      <Input
                        placeholder="Description"
                        className="col-span-5"
                        required
                        value={item.description}
                        onChange={(e) => {
                          const newItems = [...formData.items];
                          newItems[index].description = e.target.value;
                          setFormData({ ...formData, items: newItems });
                        }}
                      />
                      <Input
                        type="number"
                        placeholder="Qty"
                        className="col-span-2"
                        required
                        min="1"
                        value={item.quantity}
                        onChange={(e) => {
                          const newItems = [...formData.items];
                          newItems[index].quantity = parseInt(e.target.value) || 1;
                          setFormData({ ...formData, items: newItems });
                        }}
                      />
                      <Input
                        type="number"
                        placeholder="Price"
                        className="col-span-3"
                        required
                        min="0"
                        step="0.01"
                        value={item.price}
                        onChange={(e) => {
                          const newItems = [...formData.items];
                          newItems[index].price = parseFloat(e.target.value) || 0;
                          setFormData({ ...formData, items: newItems });
                        }}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="col-span-2"
                        onClick={() => removeItem(index)}
                        disabled={formData.items.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addItem} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Item
                  </Button>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold">
                    Total: ${formData.items.reduce((sum, item) => sum + item.quantity * item.price, 0).toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingQuotation ? "Update" : "Create"} Quotation</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search quotations by client or ID..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant={statusFilter === "All" ? "default" : "outline"} onClick={() => setStatusFilter("All")}>All</Button>
              <Button variant={statusFilter === "Draft" ? "default" : "outline"} onClick={() => setStatusFilter("Draft")}>Draft</Button>
              <Button variant={statusFilter === "Sent" ? "default" : "outline"} onClick={() => setStatusFilter("Sent")}>Sent</Button>
              <Button variant={statusFilter === "Accepted" ? "default" : "outline"} onClick={() => setStatusFilter("Accepted")}>Accepted</Button>
            </div>
          </div>
        </Card>

        {/* Quotations Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Quote ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Client
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Valid Until
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredQuotations.map((quote) => (
                  <tr key={quote.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-4 px-4">
                      <span className="font-medium text-foreground">{quote.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">{quote.client}</p>
                        <p className="text-sm text-muted-foreground">{quote.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-foreground">${quote.amount.toFixed(2)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-muted-foreground">{quote.date}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-muted-foreground">{quote.validUntil}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          quote.status === "Accepted"
                            ? "bg-green-100 text-green-700"
                            : quote.status === "Sent"
                            ? "bg-blue-100 text-blue-700"
                            : quote.status === "Draft"
                            ? "bg-gray-100 text-gray-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {quote.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(quote)} title="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" title="Download">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" title="Send">
                          <Send className="h-4 w-4" />
                        </Button>
                        {quote.status === "Accepted" && (
                          <Button
                            size="sm"
                            onClick={() => handleConvertToInvoice(quote.id)}
                            title="Convert to Invoice"
                          >
                            <FileText className="h-4 w-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="outline" onClick={() => handleDelete(quote.id)} title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Quotations;
