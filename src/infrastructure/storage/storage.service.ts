import { Injectable } from "@nestjs/common";

@Injectable()
export class StorageService {
  /**
   * Uploads a file to a storage provider (e.g. AWS S3).
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async uploadFile(_file: Buffer, fileName: string): Promise<string> {
    return `https://storage.example.com/mock/${fileName}`;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getSignedUrl(key: string, _ttl: number): Promise<string> {
    return `https://storage.example.com/${key}?signed=true`;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteFile(_key: string): Promise<void> {}
}
