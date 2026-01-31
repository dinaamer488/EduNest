import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AboutUsComponent } from './features/about-us/about-us.component';
import { BlogComponent } from './features/blog/blog.component';
import { CareersComponent } from './features/careers/careers.component';
import { CoursesComponent } from './features/courses/courses.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { MembershipComponent } from './features/membership/membership.component';
import { CourseDetalisComponent } from './features/course-detalis/course-detalis.component';

export const routes: Routes = [
    {path:'',component:MainLayoutComponent,children:[
         { path: 'home', component: HomeComponent, title: 'Home Page',},
  { path: 'about', component: AboutUsComponent, title: 'AboutUs Page' },
  { path: 'blog', component: BlogComponent, title: 'Blog Page' },
  { path: 'careers', component: CareersComponent, title: 'Careers Page' },
  { path: 'courses', component: CoursesComponent, title: 'Courses Page' },
  { path: 'membership', component: MembershipComponent, title: 'Membership Page' },
  // { path: 'courseDetalis/:id', component: CourseDetalisComponent, title: 'CourseDetalis Page' },
  { path: 'courseDetalis', component: CourseDetalisComponent, title: 'CourseDetalis Page' },



    ]},
{path:'',component:AuthLayoutComponent,children:[
  {path:"login",component:LoginComponent,title:'Login Page'},
  {path:'register',component:RegisterComponent,title:'Register Page'}
]},

 
];
