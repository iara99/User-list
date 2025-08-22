import { Component, inject, signal } from '@angular/core';
import { UserListComponent } from "../user-list-component/user-list-component";
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/interfaces/user.interface';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-user-detail-component',
  imports: [UserListComponent, ButtonModule],
  templateUrl: './user-detail-component.html',
  styleUrl: './user-detail-component.css'
})
export class UserDetailComponent {

  userService = inject(UserService);
  userDetail = signal<User | null>(null);
  detailsArray = [
    {key: "Nombre", value: "name"},
    {key: "Usuario", value: "username"},
    {key: "Teléfono", value: "phone"},
    {key: "Email", value: "email"},
    {key: "Sitio web", value: "website"},
    {key: "Empresa", value: "company.name"},
    {key: "Dirección", value: "address.street"},
    {key: "Ciudad", value: "address.city"},
    {key: "Código postal", value: "address.zipcode"},
  ]

  viewDetail(id:number) {
    const user = this.userService.usersList().find( user => user.id === id) ?? null;
    this.userDetail.set(user);
  }

  getValue(obj: any, path: string) {
    if (!obj) return null;

    for (let key of path.split('.')) {
      obj = obj[key];
    }
    return obj;
  }


  removeSelect(){
    this.userDetail.set(null);
  }
  
}
