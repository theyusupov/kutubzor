import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ImageService } from './image.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerUploadUserImage } from 'src/shared/multer';
import { Express } from 'express';
import * as path from 'path'
import * as fs from 'fs'


@Controller('image')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  @Post('/upload-image')
  @UseInterceptors(FileInterceptor('image', {storage:multerUploadUserImage}))
  uploadImage(@UploadedFile() image: Express.Multer.File) {
    if(!image){
      return {error:'Not image uploaded'}
    }
    return {image:image.filename};
  }

  @Get('/get-images')
  getImage() {
    const directoryPath = path.join(__dirname, '../../images');
    const files = fs.readdirSync(directoryPath);
    const fileUrls = files.map((file) => ({
      filename: file,
      url: file,
    }));

    return fileUrls;
  }
}
