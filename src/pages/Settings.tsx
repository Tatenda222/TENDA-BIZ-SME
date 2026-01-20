import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your business profile and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList>
            <TabsTrigger value="profile">Business Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">Business Information</h2>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="business-name">Business Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="business-name" placeholder="Your Business Name" className="pl-10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="phone" placeholder="+1234567890" className="pl-10" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="business@example.com" className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Business Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="address" placeholder="123 Business Street, City, Country" className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="whatsapp" placeholder="+1234567890" className="pl-10" />
                  </div>
                  <p className="text-xs text-muted-foreground">Used for sending invoices and notifications</p>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button>Save Changes</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">Notification Preferences</h2>
              <p className="text-muted-foreground">Notification settings coming soon...</p>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">Subscription & Billing</h2>
              <div className="space-y-4">
                <div className="p-4 bg-primary-light rounded-lg border border-primary">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">Free Plan</p>
                      <p className="text-sm text-muted-foreground">Currently active</p>
                    </div>
                    <Button onClick={() => window.location.href = '/pricing'}>Upgrade to Premium</Button>
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="font-semibold text-foreground mb-3">Premium Features</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Unlimited invoices and expenses</li>
                    <li>• Advanced analytics and reports</li>
                    <li>• Priority customer support</li>
                    <li>• Custom branding on invoices</li>
                    <li>• Multi-user access</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
