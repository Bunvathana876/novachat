import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getHealth(){
    return {
      application: 'NovaChat',
      status: 'online',
      version: '1.0.0',
    }
  }

  getAbout() {
    return {
        "name": "NovaChat",
        "description": "Real-time messaging application",
        "developer": "Bun Vathana"
    }
  }
}
