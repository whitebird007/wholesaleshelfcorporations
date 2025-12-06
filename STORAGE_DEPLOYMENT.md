# Storage Deployment Guide

This document explains how to configure file storage for document uploads in different deployment environments.

## Overview

The application uses S3-compatible storage for uploading and managing documents (corporation certificates, contracts, legal documents). The storage system is abstracted through helper functions, making it easy to switch between different storage providers.

## Manus Platform (Default)

When deployed on Manus platform, S3 storage is **automatically configured** and ready to use. No additional setup required.

The following environment variables are automatically injected:
- `S3_ENDPOINT`
- `S3_BUCKET`
- `S3_ACCESS_KEY_ID`
- `S3_SECRET_ACCESS_KEY`
- `S3_REGION`

## Alternative Deployment (AWS, Vercel, Custom Server)

If you deploy this application to another platform, you need to configure S3 storage manually.

### Option 1: AWS S3

1. **Create an S3 bucket** in your AWS account
2. **Create an IAM user** with S3 access permissions
3. **Set environment variables**:
   ```bash
   S3_ENDPOINT=https://s3.amazonaws.com
   S3_BUCKET=your-bucket-name
   S3_ACCESS_KEY_ID=your-access-key
   S3_SECRET_ACCESS_KEY=your-secret-key
   S3_REGION=us-east-1
   ```

### Option 2: Cloudflare R2

1. **Create an R2 bucket** in Cloudflare dashboard
2. **Generate API tokens** with R2 access
3. **Set environment variables**:
   ```bash
   S3_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com
   S3_BUCKET=your-bucket-name
   S3_ACCESS_KEY_ID=your-r2-access-key
   S3_SECRET_ACCESS_KEY=your-r2-secret-key
   S3_REGION=auto
   ```

### Option 3: DigitalOcean Spaces

1. **Create a Space** in DigitalOcean
2. **Generate access keys**
3. **Set environment variables**:
   ```bash
   S3_ENDPOINT=https://nyc3.digitaloceanspaces.com
   S3_BUCKET=your-space-name
   S3_ACCESS_KEY_ID=your-access-key
   S3_SECRET_ACCESS_KEY=your-secret-key
   S3_REGION=nyc3
   ```

### Option 4: MinIO (Self-Hosted)

1. **Deploy MinIO server**
2. **Create a bucket**
3. **Set environment variables**:
   ```bash
   S3_ENDPOINT=https://your-minio-server.com
   S3_BUCKET=your-bucket-name
   S3_ACCESS_KEY_ID=your-minio-access-key
   S3_SECRET_ACCESS_KEY=your-minio-secret-key
   S3_REGION=us-east-1
   ```

## Storage Helper Functions

The application uses these helper functions (located in `server/_core/storage.ts`):

### `storagePut(key, data, contentType?)`
Uploads a file to S3 storage.

**Parameters:**
- `key` (string): Relative file path (e.g., `documents/certificate-123.pdf`)
- `data` (Buffer): File content as buffer
- `contentType` (string, optional): MIME type (e.g., `application/pdf`)

**Returns:**
```typescript
{
  key: string,    // Full S3 key
  url: string     // Public URL to access the file
}
```

**Example:**
```typescript
import { storagePut } from './_core/storage';

const fileBuffer = Buffer.from(fileData);
const result = await storagePut(
  `documents/reservation-${reservationId}/certificate.pdf`,
  fileBuffer,
  'application/pdf'
);

console.log(result.url); // https://...
```

### `storageGet(key, expiresIn?)`
Generates a presigned URL for downloading a file.

**Parameters:**
- `key` (string): Relative file path
- `expiresIn` (number, optional): URL expiration in seconds (default: 3600)

**Returns:**
```typescript
{
  key: string,    // Full S3 key
  url: string     // Presigned URL
}
```

**Example:**
```typescript
import { storageGet } from './_core/storage';

const result = await storageGet(
  `documents/reservation-${reservationId}/certificate.pdf`,
  7200  // 2 hours
);

console.log(result.url); // Presigned URL
```

## File Upload Implementation

### Backend (tRPC Procedure)

```typescript
import { storagePut } from '../_core/storage';

uploadDocument: adminProcedure
  .input(z.object({
    reservationId: z.number(),
    fileName: z.string(),
    fileData: z.string(), // Base64 encoded
    fileType: z.string(),
  }))
  .mutation(async ({ ctx, input }) => {
    // Convert base64 to buffer
    const fileBuffer = Buffer.from(input.fileData, 'base64');
    
    // Upload to S3
    const result = await storagePut(
      `documents/reservation-${input.reservationId}/${input.fileName}`,
      fileBuffer,
      input.fileType
    );
    
    // Save to database
    await db.insert(documents).values({
      reservationId: input.reservationId,
      fileName: input.fileName,
      fileUrl: result.url,
      fileSize: fileBuffer.length,
      fileType: input.fileType,
      uploadedBy: ctx.user!.email!,
    });
    
    return { success: true, url: result.url };
  })
```

### Frontend (React Component)

```typescript
const handleFileUpload = async (file: File) => {
  // Read file as base64
  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64Data = e.target?.result?.toString().split(',')[1];
    
    // Upload via tRPC
    await uploadMutation.mutateAsync({
      reservationId: reservation.id,
      fileName: file.name,
      fileData: base64Data!,
      fileType: file.type,
    });
  };
  reader.readAsDataURL(file);
};
```

## Security Considerations

1. **File Type Validation**: Always validate file types on both client and server
2. **File Size Limits**: Set maximum file size (e.g., 10MB for documents)
3. **Access Control**: Only allow reservation owners to download their documents
4. **Virus Scanning**: Consider integrating virus scanning for uploaded files
5. **CORS Configuration**: Configure CORS on your S3 bucket for direct uploads

## Troubleshooting

### Files not uploading
- Check environment variables are set correctly
- Verify S3 bucket permissions
- Check network connectivity to S3 endpoint

### Files not accessible
- Verify bucket public access settings
- Check CORS configuration
- Ensure presigned URLs haven't expired

### Storage quota exceeded
- Monitor bucket usage
- Implement file cleanup policies
- Consider archiving old documents

## Migration Between Storage Providers

To migrate from one storage provider to another:

1. Update environment variables with new provider credentials
2. Use AWS CLI or similar tools to copy existing files:
   ```bash
   aws s3 sync s3://old-bucket s3://new-bucket
   ```
3. Update database `fileUrl` values if needed
4. Test file access before switching production traffic

## Support

For storage-related issues:
- Manus Platform: Contact support at https://help.manus.im
- AWS S3: Check AWS documentation
- Other providers: Refer to provider-specific documentation
