import { ImageService } from './image.service';
export declare class ImageController {
    private readonly imageService;
    constructor(imageService: ImageService);
    uploadImage(image: Express.Multer.File): {
        error: string;
        image?: undefined;
    } | {
        image: string;
        error?: undefined;
    };
    getImage(): {
        filename: string;
        url: string;
    }[];
}
