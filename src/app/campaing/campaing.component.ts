import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-campaing',
  templateUrl: './campaing.component.html',
  styleUrls: ['./campaing.component.css']
})
export class CampaingComponent {
  Users: any;
  user: any
  displayName="login";
  skills: any;
  stream: any;
  year: any;
  score: any;
  campaingResponseMessage: any;
  expandedRowId: number | null = null; // Track the ID of the expanded row
  additionalDetails: string = ""; // Store additional details for the expanded row
  expandedUserData: any = {};
  campaignData: any[] = [];
  userId: any;

  constructor( private AuthService: AuthService, private cdr: ChangeDetectorRef,private router:Router) { }

  loadUsers(): void {
    this.displayName='loadUsers';
      this.AuthService.getdata().subscribe(
        (data: any) => {
          this.Users = data.result; // Assign the retrieved user data to the array
          console.log(data);
        },
        (error: any) => {
          console.error('Error fetching user data:', error);
        }
      );
    }
    
  campaingDetails() {
    const userData = {
      skills: this.skills,
      stream: this.stream,
      year: this.year,
      score: this.score,
    };
  
      this.AuthService.campaingpost(userData).subscribe(
        (data: any) => {
          console.log(data);
          if (data['Status'] === 200) {
            this.campaingResponseMessage = 'Campaing Edited Successfully';
          } else {
            this.campaingResponseMessage = 'failed';
          }
        },
        (error: any) => {
          console.error(error);
          this.campaingResponseMessage = 'An error occurred';
        }
      );
    }
ngOnInit(): void {
  this.loadUsers();
}
addDetails(){
  this.displayName='addDetails';
}
toggleRow(user: any) {
  if (this.expandedRowId === user.id) {
    this.expandedRowId = null; // Collapse the row if it's already expanded
  } else {
    this.expandedRowId = user.id; // Expand the clicked row
    this.expandedUserData = user; // Store the user data for the expanded row
    this.campaignData = this.getCampaignDataForUser(user.id);
  }
}
getCampaignDataForUser(userId: number): any[] {
  if (this.userId) {
    this.AuthService.campaingpost(this.userId).subscribe(
      (data: any) => {
        this.userId = data.result;
        console.log(data.result);
        if (data['status'] === 200) {
          this.campaingResponseMessage = 'User profile fetched successfully';
        } else {
          this.campaingResponseMessage = 'User profile fetch failed';
        }
      },
      (error: any) => {
        console.error('Error fetching user data:', error);
        this.campaingResponseMessage = 'Error fetching user profile';
      }
    );
  } else {
    this.campaingResponseMessage = 'Please provide an email address';
  }

  // Implement your logic to retrieve campaign data for the given user ID
  // This function should return an array of campaign data related to the user.
  // Replace this example with actual data retrieval from your source.
  return [];
}




}
