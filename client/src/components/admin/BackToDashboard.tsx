import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BackToDashboard() {
  return (
    <Link href="/admin">
      <Button 
        variant="ghost" 
        className="mb-6 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>
    </Link>
  );
}
