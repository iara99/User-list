import { Component } from '@angular/core';
import { UserDetailComponent } from "src/app/components/user-detail-component/user-detail-component";

@Component({
  selector: 'app-user-page',
  imports: [UserDetailComponent],
  templateUrl: './user-page.html',
  styleUrl: './user-page.css'
})
export class UserPageComponent {

}
