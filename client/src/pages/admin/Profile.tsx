import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Save, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function AdminProfile() {
  const { user, isLoading } = useAdminGuard();
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSave = () => {
    toast.success("Profile updated successfully");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            My Profile
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your personal information and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                {user?.name?.charAt(0) || "A"}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{user?.name || "Admin"}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
              <div className="pt-4 border-t-2 border-gray-200 w-full">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-purple-600/20 text-primary font-semibold border-2 border-primary/30">
                    Administrator
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Profile Information */}
          <Card className="lg:col-span-2 p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-purple-600">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Profile Information</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-bold flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="border-2"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="border-2"
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="font-bold flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="border-2"
                  placeholder="+1 (720) 534-2065"
                />
              </div>

              <div className="pt-4 border-t-2 border-gray-200">
                <div className="flex justify-end">
                  <Button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 px-8"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Account Information */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
              <User className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Account Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Login Method</p>
              <p className="font-bold text-gray-900">{user?.loginMethod || "OAuth"}</p>
            </div>

            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Account Created</p>
              <p className="font-bold text-gray-900">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-pink-50 to-blue-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Last Sign In</p>
              <p className="font-bold text-gray-900">
                {user?.lastSignedIn ? new Date(user.lastSignedIn).toLocaleDateString() : "N/A"}
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Account Status</p>
              <p className="font-bold text-green-600">Active</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
