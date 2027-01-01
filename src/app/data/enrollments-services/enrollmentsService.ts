import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { EnrollmentsServicesRequest } from './models/enrollments-services-request';

@Injectable({
  providedIn: 'root',
})
export class EnrollmentsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  createEnrollment(data: EnrollmentsServicesRequest) {
    return this.http.post(`${this.apiUrl}/enrollments`, data);
  }

  getEnrollments() {
    return this.http.get(`${this.apiUrl}/enrollments`);
  }

  getEnrollmentById(id: string) {
    return this.http.get(`${this.apiUrl}/enrollments/${id}`);
  }
}
