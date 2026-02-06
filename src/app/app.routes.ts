import { Routes } from '@angular/router';
import { HomeComponent } from './features/website/home/home.component';
import { AboutUsComponent } from './features/website/about-us/about-us.component';
import { BlogComponent } from './features/website/blog/blog.component';
import { CareersComponent } from './features/website/careers/careers.component';
import { CoursesComponent } from './features/website/courses/courses.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { MembershipComponent } from './features/website/membership/membership.component';
import { CourseDetalisComponent } from './features/website/course-detalis/course-detalis.component';
import { DashboardLayoutComponent } from './core/layouts/dashboard-layout/dashboard-layout.component';
import path from 'path';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { CalendarsComponent } from './features/dashboard/calendars/calendars.component';
import { DiscussionsComponent } from './features/dashboard/discussions/discussions.component';
import { LiveSessionsComponent } from './features/dashboard/live-sessions/live-sessions.component';
import { UseresComponent } from './features/dashboard/useres/useres.component';
import { AssignmentsComponent } from './features/dashboard/assignments/assignments.component';
import { CertificatesComponent } from './features/dashboard/certificates/certificates.component';
import { PaymentsComponent } from './features/dashboard/payments/payments.component';
import { ReportsComponent } from './features/dashboard/reports/reports.component';
import { SettingsComponent } from './features/dashboard/settings/settings.component';
import { CoursesInfoComponent } from './features/dashboard/courses-info/courses-info.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent, title: 'Home Page' },
      { path: 'about', component: AboutUsComponent, title: 'AboutUs Page' },
      { path: 'blog', component: BlogComponent, title: 'Blog Page' },
      { path: 'careers', component: CareersComponent, title: 'Careers Page' },
      { path: 'courses', component: CoursesComponent, title: 'Courses Page' },
      { path: 'membership', component: MembershipComponent, title: 'Membership Page' },
      // { path: 'courseDetalis/:id', component: CourseDetalisComponent, title: 'CourseDetalis Page' },
      { path: 'courseDetalis', component: CourseDetalisComponent, title: 'CourseDetalis Page' },
    ],
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent, title: 'Login Page' },
      { path: 'register', component: RegisterComponent, title: 'Register Page' },
    ],
  },
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
      { path: 'calendars', component: CalendarsComponent, title: 'Calendars' },
      { path: 'discussions', component: DiscussionsComponent, title: 'Discussions' },
      { path: 'live-sessions', component: LiveSessionsComponent, title: 'Live Sessions' },
      { path: 'users', component: UseresComponent, title: 'Users' },
      { path: 'courses-info', component: CoursesInfoComponent, title: 'Courses' },
      { path: 'assignments', component: AssignmentsComponent, title: 'Assignments' },
      { path: 'certificates', component: CertificatesComponent, title: 'Certificates' },
      { path: 'payments', component: PaymentsComponent, title: 'Payments' },
      { path: 'reports', component: ReportsComponent, title: 'Reports' },
      { path: 'settings', component: SettingsComponent, title: 'Settings' },
    ],
  },
];
