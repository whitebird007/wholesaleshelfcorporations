import { useState, useMemo } from "react";
import { corporationInventory } from "@/data/inventory";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function InventorySection() {
  const [selectedState, setSelectedState] = useState<string>("all");

  // Get unique states from inventory
  const states = useMemo(() => {
    const uniqueStates = Array.from(new Set(corporationInventory.map(corp => corp.state)));
    return uniqueStates.sort();
  }, []);

  // Filter corporations by selected state
  const filteredCorporations = useMemo(() => {
    if (selectedState === "all") {
      return corporationInventory;
    }
    return corporationInventory.filter(corp => corp.state === selectedState);
  }, [selectedState]);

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
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3">
            <label className="text-white font-semibold text-sm">Filter by State:</label>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-[200px] bg-white border-2 border-gray-200">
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
          <div className="text-white text-sm">
            Showing <span className="font-bold text-[oklch(0.75_0.20_160)]">{filteredCorporations.length}</span> corporation(s)
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 text-white">
                <tr>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Corporate Name</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">State</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold hidden md:table-cell">Date Filed</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Age</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Funding</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Price</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold hidden sm:table-cell">Status</th>
                  <th className="px-4 md:px-6 py-4 text-left text-xs md:text-sm font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCorporations.map((corp) => (
                  <tr key={corp.id} className="hover:bg-gray-50 transition-colors">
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
    </section>
  );
}
