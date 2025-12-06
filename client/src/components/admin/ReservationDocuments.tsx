import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Upload, FileText, Download, Trash2, Loader2 } from "lucide-react";
import { DocumentUpload } from "./DocumentUpload";

interface ReservationDocumentsProps {
  reservationId: number;
  corporationName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ReservationDocuments({
  reservationId,
  corporationName,
  open,
  onOpenChange,
}: ReservationDocumentsProps) {
  const [showUpload, setShowUpload] = useState(false);
  
  const { data: documents, refetch } = trpc.admin.getDocumentsByReservation.useQuery(
    { reservationId },
    { enabled: open }
  );

  const deleteDocument = trpc.admin.deleteDocument.useMutation({
    onSuccess: () => {
      toast.success("Document deleted successfully");
      refetch();
    },
    onError: (error: any) => {
      toast.error(`Failed to delete document: ${error.message}`);
    },
  });

  const handleUploadSuccess = () => {
    setShowUpload(false);
    refetch();
  };

  const handleDelete = (documentId: number, fileName: string) => {
    if (confirm(`Are you sure you want to delete "${fileName}"? This action cannot be undone.`)) {
      deleteDocument.mutate({ id: documentId });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Documents for {corporationName}
          </DialogTitle>
          <DialogDescription>
            Upload and manage corporation certificates, articles of incorporation, and other legal documents.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Upload Section */}
          {!showUpload ? (
            <Button
              onClick={() => setShowUpload(true)}
              className="w-full bg-gradient-to-r from-primary to-purple-600 gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload New Document
            </Button>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <DocumentUpload
                reservationId={reservationId}
              />
              <Button
                onClick={() => setShowUpload(false)}
                variant="outline"
                className="w-full mt-3"
              >
                Cancel
              </Button>
            </div>
          )}

          {/* Documents List */}
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Uploaded Documents ({documents?.length || 0})</h3>
            
            {documents && documents.length > 0 ? (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 border-2 border-gray-200 rounded-lg hover:border-primary transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{doc.fileName}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>{formatFileSize(doc.fileSize || 0)}</span>
                          <span>•</span>
                          <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2"
                        onClick={() => window.open(doc.fileUrl, '_blank')}
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(doc.id, doc.fileName)}
                        disabled={deleteDocument.isPending}
                      >
                        {deleteDocument.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No documents uploaded yet</p>
                <p className="text-sm">Upload documents to share with the customer</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
