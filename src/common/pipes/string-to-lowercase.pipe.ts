import { type ArgumentMetadata, Injectable, type PipeTransform } from "@nestjs/common";

@Injectable()
export class StrindToLowecasePipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(typeof value === 'string') {
      return value.toLocaleLowerCase()
    };

    return value;
  }
}