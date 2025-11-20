/**
 * S3 Storage Helper Module
 * 
 * Provides abstracted storage functions for file uploads and downloads.
 * Works with any S3-compatible storage provider (AWS S3, Cloudflare R2, DigitalOcean Spaces, MinIO, etc.)
 * 
 * Environment variables required:
 * - S3_ENDPOINT: S3 endpoint URL
 * - S3_BUCKET: Bucket name
 * - S3_ACCESS_KEY_ID: Access key
 * - S3_SECRET_ACCESS_KEY: Secret key
 * - S3_REGION: Region (e.g., us-east-1)
 */

import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Initialize S3 client
let s3Client: S3Client | null = null;

function getS3Client(): S3Client {
  if (!s3Client) {
    const endpoint = process.env.S3_ENDPOINT;
    const region = process.env.S3_REGION || 'us-east-1';
    const accessKeyId = process.env.S3_ACCESS_KEY_ID;
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;

    if (!endpoint || !accessKeyId || !secretAccessKey) {
      throw new Error(
        'S3 storage not configured. Please set S3_ENDPOINT, S3_ACCESS_KEY_ID, and S3_SECRET_ACCESS_KEY environment variables. ' +
        'See STORAGE_DEPLOYMENT.md for configuration instructions.'
      );
    }

    s3Client = new S3Client({
      endpoint,
      region,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      forcePathStyle: true, // Required for some S3-compatible services
    });

    console.log('[Storage] S3 client initialized successfully');
  }

  return s3Client;
}

const BUCKET_NAME = process.env.S3_BUCKET || 'wholesaleshelfcorporations';

/**
 * Upload a file to S3 storage
 * 
 * @param relKey - Relative file path (e.g., "documents/certificate-123.pdf")
 * @param data - File content as Buffer
 * @param contentType - MIME type (e.g., "application/pdf")
 * @returns Object with key and public URL
 */
export async function storagePut(
  relKey: string,
  data: Buffer,
  contentType?: string
): Promise<{ key: string; url: string }> {
  try {
    const client = getS3Client();
    const key = relKey.startsWith('/') ? relKey.slice(1) : relKey;

    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: data,
      ContentType: contentType,
    });

    await client.send(command);

    // Construct public URL
    const endpoint = process.env.S3_ENDPOINT!;
    const url = `${endpoint}/${BUCKET_NAME}/${key}`;

    console.log(`[Storage] File uploaded successfully: ${key}`);

    return { key, url };
  } catch (error) {
    console.error('[Storage] Upload failed:', error);
    throw new Error(`Failed to upload file: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Get a presigned URL for downloading a file
 * 
 * @param relKey - Relative file path
 * @param expiresIn - URL expiration in seconds (default: 3600 = 1 hour)
 * @returns Object with key and presigned URL
 */
export async function storageGet(
  relKey: string,
  expiresIn: number = 3600
): Promise<{ key: string; url: string }> {
  try {
    const client = getS3Client();
    const key = relKey.startsWith('/') ? relKey.slice(1) : relKey;

    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    const url = await getSignedUrl(client, command, { expiresIn });

    console.log(`[Storage] Presigned URL generated for: ${key}`);

    return { key, url };
  } catch (error) {
    console.error('[Storage] Failed to generate presigned URL:', error);
    throw new Error(`Failed to generate download URL: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Delete a file from S3 storage
 * 
 * @param relKey - Relative file path or full URL
 * @returns Success status
 */
export async function storageDelete(relKey: string): Promise<{ success: boolean }> {
  try {
    const client = getS3Client();
    
    // Extract key from URL if full URL is provided
    let key = relKey;
    if (relKey.includes('://')) {
      // Extract key from URL like "https://endpoint.com/bucket/path/to/file.pdf"
      const urlParts = relKey.split(`/${BUCKET_NAME}/`);
      if (urlParts.length > 1) {
        key = urlParts[1];
      }
    }
    
    key = key.startsWith('/') ? key.slice(1) : key;

    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    await client.send(command);

    console.log(`[Storage] File deleted successfully: ${key}`);

    return { success: true };
  } catch (error) {
    console.error('[Storage] Delete failed:', error);
    // Don't throw error - file might already be deleted or not exist
    return { success: false };
  }
}

/**
 * Check if S3 storage is configured and available
 */
export function isStorageAvailable(): boolean {
  try {
    getS3Client();
    return true;
  } catch {
    return false;
  }
}
