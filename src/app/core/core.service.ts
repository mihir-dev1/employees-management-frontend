import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Employee } from './model/employee.model';
import { Video } from './model/video.model';

@Injectable({
  providedIn: 'root',
})
export class CoreService {
  baseUrl: string = environment.baseUrl;
  constructor(private http: HttpClient) {}

  ajaxCall(type: string, url: string, reqData?: Employee): Observable<unknown> {
    const method = type.toLowerCase();
    const fullUrl = `${this.baseUrl}/${url}`;

    switch (method) {
      case 'get':
        return this.http.get(fullUrl);
      case 'post':
        return this.http.post(fullUrl, reqData);
      case 'put':
        return this.http.put(fullUrl, reqData);
      case 'delete':
        return this.http.delete(fullUrl);
      default:
        throw new Error(`Unsupported HTTP method: ${type}`);
    }
  }

  videoData:any = [];

  getVideoList():Observable<Video> {
    return this.http.get<Video>(
      'https://my-json-server.typicode.com/Uxtrendz/apis/videoList'
    );
  }
}
