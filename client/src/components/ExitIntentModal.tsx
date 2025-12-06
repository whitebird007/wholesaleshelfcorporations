import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if user has already seen the modal
    const hasSeenModal = localStorage.getItem("exitIntentModalSeen");
    if (hasSeenModal) return;

    // Desktop: exit-intent (mouse to top)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setIsOpen(true);
        localStorage.setItem("exitIntentModalSeen", "true");
      }
    };

    // Mobile: back action or inactivity
    let inactivityTimer: NodeJS.Timeout;
    const resetInactivityTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (!isOpen && !hasSeenModal) {
          setIsOpen(true);
          localStorage.setItem("exitIntentModalSeen", "true");
        }
      }, 60000); // 60 seconds of inactivity
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mousemove", resetInactivityTimer);
    document.addEventListener("scroll", resetInactivityTimer);
    document.addEventListener("touchstart", resetInactivityTimer);

    resetInactivityTimer();

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mousemove", resetInactivityTimer);
      document.removeEventListener("scroll", resetInactivityTimer);
      document.removeEventListener("touchstart", resetInactivityTimer);
      clearTimeout(inactivityTimer);
    };
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.phone) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit");
      setIsSubmitted(true);
      toast.success("Guide sent to your email!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to send guide. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
        >
          <X className="h-6 w-6 text-gray-600" />
        </button>

        <div className="p-8">
          {!isSubmitted ? (
            <>
              {/* Headline */}
              <h2 className="text-2xl font-bold text-[#091e36] mb-4">
                Before You Go — Want to Learn How to Build Shelf Corporations That Get Funded?
              </h2>

              {/* Subheadline */}
              <p className="text-lg font-semibold text-gray-700 mb-6">
                Download our Free Step-By-Step Guide that shows you exactly how Shelf Corporations are structured to meet lender requirements.
              </p>

              <p className="text-sm text-gray-600 italic mb-6">
                (It looks simple — until you see what actually has to be done.)
              </p>

              {/* Body Copy */}
              <div className="mb-8">
                <p className="text-gray-700 mb-4">
                  If you're thinking of building a corporation yourself to save money, this guide will show you the complete process, step-by-step:
                </p>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li>• Required structure</li>
                  <li>• Credibility features</li>
                  <li>• Compliance sequence</li>
                  <li>• Setup mistakes that destroy value</li>
                  <li>• Funding preparation requirements</li>
                  <li>• What lenders look for</li>
                  <li>• What causes instant denials</li>
                  <li>• Why sequencing and timing matter</li>
                  <li>• The exact infrastructure every corporation must have</li>
                </ul>

                <p className="text-gray-700 mb-4">
                  After reading it, most entrepreneurs realize this path:
                </p>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li>• Takes a lot of time</li>
                  <li>• Is extremely detail-sensitive</li>
                  <li>• And usually becomes more expensive to "DIY" once mistakes happen</li>
                </ul>

                <p className="text-gray-700">
                  But the guide is free — and it will give you a clear understanding of how the process really works.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(720) 534-2065"
                    className="w-full"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold py-3"
                >
                  {isLoading ? "Sending..." : "Send Me the Free Guide"}
                </Button>
              </form>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#091e36] mb-4">
                  Thank You!
                </h3>
                <p className="text-gray-700 mb-6">
                  Your guide is on its way to your email and phone.
                </p>
                <p className="text-gray-700 mb-8">
                  If you'd like clarity faster, you can also book a Strategy Call now to see 3 best-fit Credit-Ready Shelf Corporations matched to your goals.
                </p>

                <Button
                  className="w-full bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold py-3 mb-4"
                  onClick={() => {
                    handleClose();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Book Your Strategy Call
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleClose}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
