import { Controller, Get, Param } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
    @Get()
    getbooks(){
        return [
            {"id": 1,"title": "The Hobbit", "author": "J.R.R. Tolkien", "year": 1937},
            {"id": 2,"title": "1984", "author": "George Orwell", "year": 1949},
            {"id": 3,"title": "Harry Potter", "author": "J.K. Rowling", "year": 1997},
            {"id": 4,"title": "The Alchemist", "author": "Paulo Coelho", "year": 1988}
        ]
    }
   

    @Get('author/:author')
    getBooksByAuthor(@Param('author')author: string){
        return [
            {"id": 1,"title": "The Hobbit", "author": "J.R.R. Tolkien", "year": 1937},
            {"id": 2,"title": "1984", "author": "George Orwell", "year": 1949},
            {"id": 3,"title": "Harry Potter", "author": "J.K. Rowling", "year": 1997},
            {"id": 4,"title": "The Alchemist", "author": "Paulo Coelho", "year": 1988}
        ];
    }
    
     @Get(':id')
    getBooksById(){
        return [
            { "id": 1, "title": "The Hobbit", "author": "J.R.R. Tolkien", "year": 1937}
        ]
    }
}
