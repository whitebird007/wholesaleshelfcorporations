import { useState } from "react";
import CustomerPortalLayout from "@/components/customer/CustomerPortalLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { File, Download, Eye, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function CustomerDocuments() {
  const [previewDoc, setPreviewDoc] = useState<any | null>(null);
  
  const { data: documents = [], isLoading } = trpc.customer.getMyDocuments.useQuery();
  const { data: reservations = [] } = trpc.customer.getMyReservations.useQuery();

  const formatFileSize = (bytes: number) => {
    if (!bytes) return "Unknown size";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const getReservationName = (reservationId: number) => {
    const reservation = reservations.find((r: any) => r.id === reservationId);
    return reservation?.corporationName || "Unknown Corporation";
  };

  const isPDF = (fileName: string) => {
    return fileName.toLowerCase().endsWith(".pdf");
  };

  return (
    <CustomerPortalLayout>
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            My Documents
          </h1>
          <p className="text-gray-600 mt-2">
            View and download your corporation documents, certificates, and contracts
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : documents.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  No Documents Yet
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Your corporation documents will appear here once they are uploaded by our team.
                  You'll receive an email notification when new documents are available.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {documents.map((doc: any) => (
              <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <File className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{doc.fileName}</CardTitle>
                        <CardDescription className="mt-1">
                          {getReservationName(doc.reservationId)}
                        </CardDescription>
                        {doc.description && (
                          <p className="text-sm text-gray-600 mt-2">{doc.description}</p>
                        )}
                        <div className="flex gap-4 mt-3 text-xs text-gray-500">
                          <span>{formatFileSize(doc.fileSize)}</span>
                          <span>•</span>
                          <span>
                            Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {isPDF(doc.fileName) && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => setPreviewDoc(doc)}
                        >
                          <Eye className="w-4 h-4" />
                          Preview
                        </Button>
                      )}
                      <Button
                        size="sm"
                        className="gap-2"
                        onClick={() => window.open(doc.fileUrl, "_blank")}
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}

        {/* PDF Preview Dialog */}
        <Dialog open={!!previewDoc} onOpenChange={() => setPreviewDoc(null)}>
          <DialogContent className="max-w-4xl h-[80vh]">
            <DialogHeader>
              <DialogTitle>{previewDoc?.fileName}</DialogTitle>
              <DialogDescription>
                {previewDoc?.description || "Document preview"}
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-hidden">
              {previewDoc && (
                <iframe
                  src={previewDoc.fileUrl}
                  className="w-full h-full border rounded-lg"
                  title="PDF Preview"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </CustomerPortalLayout>
  );
}
