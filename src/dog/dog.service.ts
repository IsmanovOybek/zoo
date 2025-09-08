import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW';
  }
  public introduce(): string {
    return 'My name is REX';
  }

  public greet(): string {
    return 'My name is Rokki';
  }

  public modifyDetail(): string {
    return 'Succesifully modify';
  }
}
