import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Corporation } from "@/data/inventory";
import { X } from "lucide-react";

interface CompareModalProps {
  corporations: Corporation[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRemove: (id: string) => void;
}

export default function CompareModal({ corporations, open, onOpenChange, onRemove }: CompareModalProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (corporations.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Compare Corporations
          </DialogTitle>
          <DialogDescription>
            Side-by-side comparison of selected aged shelf corporations
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 text-white">
                <th className="px-4 py-3 text-left text-sm font-bold border-r border-white/20">Feature</th>
                {corporations.map((corp) => (
                  <th key={corp.id} className="px-4 py-3 text-left text-sm font-bold border-r border-white/20 relative">
                    <button
                      onClick={() => onRemove(corp.id)}
                      className="absolute top-2 right-2 p-1 hover:bg-white/20 rounded-full transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="pr-8">Corp {corporations.indexOf(corp) + 1}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {/* Corporate Name */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Corporate Name
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm font-bold text-gray-900 border-r border-gray-200">
                    {corp.name}
                  </td>
                ))}
              </tr>

              {/* State */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  State
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
                    {corp.state}
                  </td>
                ))}
              </tr>

              {/* Date Filed */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Date Filed
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
                    {corp.dateFiled}
                  </td>
                ))}
              </tr>

              {/* Age */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Age
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm font-bold text-gray-900 border-r border-gray-200">
                    {corp.age} years
                  </td>
                ))}
              </tr>

              {/* Funding Capacity */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Funding Capacity
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm font-bold text-[oklch(0.75_0.20_160)] border-r border-gray-200">
                    {formatCurrency(corp.fundingCapacity)}
                  </td>
                ))}
              </tr>

              {/* Price */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Price
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm font-bold text-gray-900 border-r border-gray-200">
                    {formatCurrency(corp.price)}
                  </td>
                ))}
              </tr>

              {/* Status */}
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200">
                  Status
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 border-r border-gray-200">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                      {corp.status}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Value Score (Price per Year) */}
              <tr className="hover:bg-gray-50 bg-blue-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 bg-blue-100 border-r border-gray-200">
                  Value Score
                  <div className="text-xs font-normal text-gray-600">(Price ÷ Age)</div>
                </td>
                {corporations.map((corp) => (
                  <td key={corp.id} className="px-4 py-3 text-sm font-bold text-blue-700 border-r border-gray-200">
                    {formatCurrency(corp.price / corp.age)}/year
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-2"
          >
            Close Comparison
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
