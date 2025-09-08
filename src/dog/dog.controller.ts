import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { DogService } from './dog.service';
import { Request, Response } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly appService: DogService) {}
  @Get()
  public getHello(): string {
    return this.appService.getHello();
  }
  @Get('greet/:id/:dogId/:mushuqId')
  public introduce(@Req() request: Request, @Res() response: Response): string {
    console.log('param', request.params);
    console.log('param', request.query);

    return this.appService.introduce();
  }
  @Get('introduce/:id')
  public greet(@Param('id') id: string, @Query('name') name: any): string {
    console.log('param', id);
    console.log('query', name);

    return this.appService.greet();
  }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body', body);

    return this.appService.modifyDetail();
  }
}
