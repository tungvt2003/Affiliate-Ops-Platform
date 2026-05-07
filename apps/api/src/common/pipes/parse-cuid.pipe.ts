import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

// CUID v1: starts with 'c', followed by 24 lowercase alphanumeric chars (total 25)
const CUID_REGEX = /^c[a-z0-9]{24}$/;

@Injectable()
export class ParseCuidPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!CUID_REGEX.test(value)) {
      throw new BadRequestException(`Validation failed (cuid is expected)`);
    }
    return value;
  }
}
