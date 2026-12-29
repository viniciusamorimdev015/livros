import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './entities/book.entity';
import { randomUUID } from 'node:crypto';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  private readonly livros: Book[] = [];

  create(createBookDto: CreateBookDto) {
    const livro: Book = {
      ...createBookDto,
      id: randomUUID(),
    };

    this.livros.push(livro);

    return livro;
  }

  findAll() {
    return this.livros;
  }

  findOne(id: string) {
    const livro = this.livros.find((l) => l.id === id);

    if (!livro) {
      throw new NotFoundException(`Livro com id ${id} não encontrado`);
    }

    return livro;
  }

  remove(id: string) {
    const indexLivro = this.livros.findIndex((l) => l.id === id);

    if (indexLivro === -1) {
      throw new NotFoundException(`Livro de id ${id} não encontrado`);
    }

    this.livros.splice(indexLivro, 1);

    return `Livro de ID ${id} removido com sucesso!!`;
  }
}
