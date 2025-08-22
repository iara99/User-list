import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { environment } from "@environments/environment";
import { User } from "../interfaces/user.interface";

@Injectable({
    providedIn: 'root',
})

export class UserService {

    private readonly http = inject(HttpClient);
    usersList = signal<User[]>([]);
    usersLoading = signal<boolean>(false);
    
    constructor(){
        this.loadUserList();
    }

    loadUserList(){
        if(this.usersLoading()) return;
        this.usersLoading.set(true);
        
        this.http.get<User[]>(`${environment.apiUrl}/users`,)
        .subscribe((resp) => {
            this.usersList.set(resp);
            this.usersLoading.set(false);
        });
    }
}