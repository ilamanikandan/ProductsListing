import { MediaFileTypeMetaDataNotFoundError } from '@error';
import { Injectable } from '@nestjs/common';
import { AppError, FileUploadData } from '@types';
import sharp from 'sharp';

@Injectable()
export class ImageService {
  async getMetadata(filebuffer: Buffer) {
    try {
      const resp = await sharp(filebuffer).metadata();
      return resp;
    } catch (e) {
      return new MediaFileTypeMetaDataNotFoundError();
    }
  }

  async getImageMetadata(file: FileUploadData) {
    const resp = await this.getMetadata(file.buffer as Buffer);
    if (resp instanceof AppError) {
      return resp;
    }

    return {
      ratio: resp.width && resp.height ? resp.width / resp.height : null,
    };
  }

  async fetchImageBinary(file: FileUploadData) {
    try {
      const { data, info } = await sharp(file.buffer as Buffer)
        .raw()
        .toBuffer({ resolveWithObject: true });

      const formattedData = new Uint8ClampedArray(data.buffer);
      const { width, height } = info;

      return { data, formattedData, width, height };
    } catch (e) {
      return new MediaFileTypeMetaDataNotFoundError();
    }
  }
}
