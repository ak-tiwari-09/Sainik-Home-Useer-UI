
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss']
})
export class MyProfileComponent implements OnInit {

  adminProfile = {
    name: 'Administrator',
    username: 'admin',
    email: 'admin@example.com',
    phone: '8197249228',
    role: 'Super Admin',
    status: 'Active',
    lastLogin: '31 Dec 2026'
  };

  ngOnInit(): void {
    // Load logged-in admin details here.
  }

}
