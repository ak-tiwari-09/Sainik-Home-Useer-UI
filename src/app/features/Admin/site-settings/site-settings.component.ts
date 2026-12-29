
import { Component } from '@angular/core';

@Component({
  selector: 'app-site-settings',
  templateUrl: './site-settings.component.html',
  styleUrls: ['./site-settings.component.scss']
})
export class SiteSettingsComponent {

  defaultSettings = {
    // General Settings
    websiteName: 'Sainik Welfare',
    websiteTitle: 'Room Reservation Management System',
    tagline: 'Comfort • Security • Service',
    logo: 'assets/images/sainik-welfare-logo.webp.png',

    // Contact Information
    email: 'info@sainikwelfare.org',
    phone: '',
    address: '',

    // Homepage Hero Section
    heroLabel: 'WELCOME TO SAINIK WELFARE ROOM RESERVATION MANAGEMENT SYSTEM',
    heroHeading: 'Find Your Perfect Stay',
    heroHighlight: 'Book Comfortably, Stay Happily.',
    heroDescription: 'Discover comfortable and affordable accommodation. Book your room easily and enjoy a pleasant stay with Sainik Welfare Room Reservation Management System.',
    heroImage: 'assets/images/home-banner.jpg',
    heroButton: 'Explore Rooms',

    // Navigation Menu
    homeMenu: 'Home',
    roomsMenu: 'Our Rooms',
    facilitiesMenu: 'Facilities',
    aboutMenu: 'About Us',
    contactMenu: 'Contact',

    // Announcement
    announcement: '',
    announcementEnabled: true,

    // Footer Settings
    footerDescription: 'Comfortable and affordable accommodation for Sainik Welfare members.',
    copyright: '© 2026 Sainik Welfare. All Rights Reserved.'
  };

  settings = { ...this.defaultSettings };

  saveSettings(): void {

    console.log('Site Settings:', this.settings);

    alert('Site settings saved successfully in the current session.');

  }

  resetSettings(): void {

    this.settings = { ...this.defaultSettings };

    alert('Settings have been reset successfully.');

  }

}
