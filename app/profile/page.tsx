import { UserProfile } from "@/components/auth/UserProfile"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-4xl font-bold text-foreground">User Profile</h1>
            <p className="text-muted-foreground">Manage your account settings and preferences</p>
          </div>
          <UserProfile />
        </div>
      </div>
    </div>
  )
}
