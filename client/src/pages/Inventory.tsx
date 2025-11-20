import { useState, useMemo } from "react";
import { corporationInventory, type Corporation } from "@/data/inventory";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import CompareModal from "@/components/CompareModal";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";

import ReservationModal from "@/components/ReservationModal";

type SortField = 'age' | 'fundingCapacity' | 'price' | null;
type SortDirection = 'asc' | 'desc';

export default function Inventory() {
  const [showInventory, setShowInventory] = useState(false);
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedAgeRange, setSelectedAgeRange] = useState<string>("all");
  const [selectedCorporation, setSelectedCorporation] = useState<Corporation | null>(null);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast.error("Please accept the terms and consent to continue");
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Show inventory after form submission
    setShowInventory(true);
    toast.success("Access granted! Viewing available corporations.");
  };

  const handleReserveClick = (corp: Corporation) => {
    setSelectedCorporation(corp);
    setReservationModalOpen(true);
  };

  const handleCompareToggle = (corpId: string) => {
    setSelectedForCompare(prev => {
      if (prev.includes(corpId)) {
        return prev.filter(id => id !== corpId);
      } else {
        if (prev.length >= 4) {
          toast.error("You can compare up to 4 corporations at a time");
          return prev;
        }
        return [...prev, corpId];
      }
    });
  };

  const handleOpenCompare = () => {
    if (selectedForCompare.length < 2) {
      toast.error("Please select at least 2 corporations to compare");
      return;
    }
    setCompareModalOpen(true);
  };

  const handleRemoveFromCompare = (corpId: string) => {
    setSelectedForCompare(prev => prev.filter(id => id !== corpId));
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle direction if same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // New field, default to ascending
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 ml-1 inline-block opacity-50" />;
    }
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-4 h-4 ml-1 inline-block" />
      : <ArrowDown className="w-4 h-4 ml-1 inline-block" />;
  };

  // Get unique states from inventory
  const states = useMemo(() => {
    const uniqueStates = Array.from(new Set(corporationInventory.map(corp => corp.state)));
    return uniqueStates.sort();
  }, []);

  // Filter and sort corporations
  const filteredCorporations = useMemo(() => {
    let filtered = corporationInventory;
    
    // Filter by state
    if (selectedState !== "all") {
      filtered = filtered.filter(corp => corp.state === selectedState);
    }
    
    // Filter by age range
    if (selectedAgeRange !== "all") {
      filtered = filtered.filter(corp => {
        if (selectedAgeRange === "3-5") {
          return corp.age >= 3 && corp.age < 5;
        } else if (selectedAgeRange === "5-8") {
          return corp.age >= 5 && corp.age < 8;
        } else if (selectedAgeRange === "8+") {
          return corp.age >= 8;
        }
        return true;
      });
    }
    
    // Sort
    if (sortField) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        const modifier = sortDirection === 'asc' ? 1 : -1;
        return (aValue - bValue) * modifier;
      });
    }
    
    return filtered;
  }, [selectedState, selectedAgeRange, sortField, sortDirection]);

  const compareCorps = filteredCorporations.filter(corp => selectedForCompare.includes(corp.id));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />
      
      <main className="flex-1 py-12 md:py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Aged Corporation{" "}
              <span className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Inventory
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our current selection of credit-ready aged shelf corporations with established business history and funding capacity.
            </p>
          </div>

          {showInventory ? (
            <div className="space-y-8">
              {/* Filter Controls */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1">
                    <div className="flex items-center gap-3">
                      <label className="font-semibold text-sm text-gray-700 whitespace-nowrap">Filter by State:</label>
                      <Select value={selectedState} onValueChange={setSelectedState}>
                        <SelectTrigger className="w-[180px] border-2">
                          <SelectValue placeholder="All States" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All States</SelectItem>
                          {states.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="font-semibold text-sm text-gray-700 whitespace-nowrap">Age Range:</label>
                      <Select value={selectedAgeRange} onValueChange={setSelectedAgeRange}>
                        <SelectTrigger className="w-[180px] border-2">
                          <SelectValue placeholder="All Ages" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Ages</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="5-8">5-8 years</SelectItem>
                          <SelectItem value="8+">8+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-gray-700 text-sm">
                      Showing <span className="font-bold text-primary">{filteredCorporations.length}</span> corporation(s)
                    </div>
                    {selectedForCompare.length > 0 && (
                      <Button
                        onClick={handleOpenCompare}
                        className="bg-primary text-white hover:bg-primary/90 font-bold"
                        size="sm"
                      >
                        Compare ({selectedForCompare.length})
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 text-white">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-bold w-12">Compare</th>
                        <th className="px-6 py-4 text-left text-sm font-bold">Corporate Name</th>
                        <th className="px-6 py-4 text-left text-sm font-bold">State</th>
                        <th className="px-6 py-4 text-left text-sm font-bold">Date Filed</th>
                        <th 
                          className="px-6 py-4 text-left text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                          onClick={() => handleSort('age')}
                        >
                          Age{getSortIcon('age')}
                        </th>
                        <th 
                          className="px-6 py-4 text-left text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                          onClick={() => handleSort('fundingCapacity')}
                        >
                          Funding Capacity{getSortIcon('fundingCapacity')}
                        </th>
                        <th 
                          className="px-6 py-4 text-left text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                          onClick={() => handleSort('price')}
                        >
                          Price{getSortIcon('price')}
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-bold">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-bold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredCorporations.map((corp) => (
                        <tr key={corp.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <Checkbox
                              checked={selectedForCompare.includes(corp.id)}
                              onCheckedChange={() => handleCompareToggle(corp.id)}
                            />
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-900">{corp.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">{corp.state}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">{corp.dateFiled}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">{corp.age} year(s)</td>
                          <td className="px-6 py-4 text-sm font-semibold text-[oklch(0.75_0.20_160)]">
                            {formatCurrency(corp.fundingCapacity)}
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-gray-900">{formatCurrency(corp.price)}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                              {corp.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <Button
                              size="sm"
                              onClick={() => handleReserveClick(corp)}
                              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                            >
                              Reserve Now
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong>Important Disclaimer:</strong> "Funding Capacity" is a good-faith estimate and not a guaranteed funding amount. 
                  "Credit-Ready" means the corporation includes Time-in-Business and business credibility features. 
                  The 80 Paydex Score is not included and is available separately through the optional CorporateCashCredit.com program, 
                  typically achieved within 45–60 days if all steps are followed.
                </p>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-gray-200">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-full mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">Access Protected Inventory</h2>
                  <p className="text-gray-600">
                    To protect the privacy of our aged corporations and avoid our inventory from being indexed by search engines, 
                    please provide your contact information.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="inv-name" className="text-sm font-bold">Name *</Label>
                    <Input
                      id="inv-name"
                      type="text"
                      placeholder="Your full name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-email" className="text-sm font-bold">Email *</Label>
                    <Input
                      id="inv-email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-phone" className="text-sm font-bold">Cell Phone *</Label>
                    <Input
                      id="inv-phone"
                      type="tel"
                      placeholder="+1 (720) 534-2065"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  </div>

                  {/* eSignature & Consent */}
                  <div className="space-y-4 pt-4 border-t-2 border-gray-200">
                    <h3 className="font-bold text-sm">eSignature & Consent</h3>
                    
                    <div className="text-xs text-gray-600 leading-relaxed space-y-2 max-h-32 overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <p>
                        By submitting this form, you confirm your agreement to our Terms of Use, Privacy Policy, and consent to be contacted 
                        regarding this and future offerings via phone, SMS, email, and other methods.
                      </p>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="inv-consent"
                        required
                        checked={formData.consent}
                        onCheckedChange={(checked) => 
                          setFormData({ ...formData, consent: checked as boolean })
                        }
                        className="mt-1"
                      />
                      <label
                        htmlFor="inv-consent"
                        className="text-sm font-medium leading-relaxed cursor-pointer"
                      >
                        Yes, I agree to the Terms and authorize contact as described above. *
                      </label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold uppercase text-sm tracking-wide py-7 rounded-xl shadow-xl hover:shadow-2xl transition-all"
                  >
                    Show Corp Inventory!
                  </Button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
      
      {/* Reservation Modal */}
      <ReservationModal
        corporation={selectedCorporation}
        open={reservationModalOpen}
        onOpenChange={setReservationModalOpen}
      />

      {/* Compare Modal */}
      <CompareModal
        corporations={compareCorps}
        open={compareModalOpen}
        onOpenChange={setCompareModalOpen}
        onRemove={handleRemoveFromCompare}
      />
    </div>
  );
}
