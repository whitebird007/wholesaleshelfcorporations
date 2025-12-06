import { useState, useMemo } from "react";
import { corporationInventory, type Corporation } from "@/data/inventory";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";
import ReservationModal from "@/components/ReservationModal";
import CompareModal from "@/components/CompareModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortField = 'age' | 'fundingCapacity' | 'price' | null;
type SortDirection = 'asc' | 'desc';

export default function InventorySection() {
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedAgeRange, setSelectedAgeRange] = useState<string>("all");
  const [selectedCorporation, setSelectedCorporation] = useState<Corporation | null>(null);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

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
    <section className="relative py-12 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-white">
            Available{" "}
            <span className="bg-gradient-to-r from-[oklch(0.75_0.20_160)] via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Corporation Inventory
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Browse our current selection of credit-ready aged shelf corporations with established business history.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-8 bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1">
              <div className="flex items-center gap-3">
                <label className="text-white font-semibold text-sm whitespace-nowrap">Filter by State:</label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="w-[180px] bg-white border-2 border-gray-200">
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
                <label className="text-white font-semibold text-sm whitespace-nowrap">Age Range:</label>
                <Select value={selectedAgeRange} onValueChange={setSelectedAgeRange}>
                  <SelectTrigger className="w-[180px] bg-white border-2 border-gray-200">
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
              <div className="text-white text-sm">
                Showing <span className="font-bold text-[oklch(0.75_0.20_160)]">{filteredCorporations.length}</span> corporation(s)
              </div>
              {selectedForCompare.length > 0 && (
                <Button
                  onClick={handleOpenCompare}
                  className="bg-white text-primary hover:bg-white/90 font-bold"
                  size="sm"
                >
                  Compare ({selectedForCompare.length})
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 text-white">
                <tr>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold w-12">Compare</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Corporate Name</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">State</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold hidden md:table-cell">Date Filed</th>
                  <th 
                    className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                    onClick={() => handleSort('age')}
                  >
                    Age{getSortIcon('age')}
                  </th>
                  <th 
                    className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                    onClick={() => handleSort('fundingCapacity')}
                  >
                    Funding{getSortIcon('fundingCapacity')}
                  </th>
                  <th 
                    className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold cursor-pointer hover:bg-white/20 transition-colors"
                    onClick={() => handleSort('price')}
                  >
                    Price{getSortIcon('price')}
                  </th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold hidden sm:table-cell">Status</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCorporations.map((corp) => (
                  <tr key={corp.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 md:px-6 py-4">
                      <Checkbox
                        checked={selectedForCompare.includes(corp.id)}
                        onCheckedChange={() => handleCompareToggle(corp.id)}
                      />
                    </td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm font-semibold text-gray-900">{corp.name}</td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-700">{corp.state}</td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-700 hidden md:table-cell">{corp.dateFiled}</td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-700">{corp.age}y</td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm font-semibold text-[oklch(0.75_0.20_160)]">
                      {formatCurrency(corp.fundingCapacity)}
                    </td>
                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm font-bold text-gray-900">{formatCurrency(corp.price)}</td>
                    <td className="px-4 md:px-6 py-4 hidden sm:table-cell">
                      <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        {corp.status}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <Button
                        size="sm"
                        onClick={() => handleReserveClick(corp)}
                        className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-xs"
                      >
                        Reserve
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Important Disclaimer:</strong> "Funding Capacity" is a good-faith estimate and not a guaranteed funding amount. 
            "Credit-Ready" means the corporation includes Time-in-Business and business credibility features. 
            The 80 Paydex Score is not included and is available separately through the optional CorporateCashCredit.com program, 
            typically achieved within 45–60 days if all steps are followed.
          </p>
        </div>
      </div>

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
    </section>
  );
}
