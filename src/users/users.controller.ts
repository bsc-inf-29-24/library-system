import { Controller, Get,Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
    @Get()
    getusers(){
        return[
            {"id": 1,"name":"Alice Banda","email":"alice@library.com","role": "admin" }, 
            {"id": 2,"name":"Bob Phiri", "email": "bob@library.com","role": "member" }, 
            {"id": 3,"name":"Carol Tembo","email":"carol@library.com","role":"member" }, 
            {"id": 4, "name":"David Mwale","email": "david@library.com","role":"admin"  } 
        ]
    }

    @Get('role/:role')
    getusersByRole(@Param('role')role: string){
        return[
            { "id": 1,"name":"Alice Banda","email":"alice@library.com","role":"admin" }, 
            { "id": 4,"name": "David Mwale","email": "david@library.com","role":"admin" }  
        ]
    }

    @Get('id')
    getusersbyId(){
        return[
            {"id": 3,"name":"Carol Tembo", "email":"carol@library.com", "role": "member" } 
        ]
    }
}
