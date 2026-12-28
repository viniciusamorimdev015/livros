import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {
  private readonly livros = [];

  findAll() {
    return this.livros;
  }
}
