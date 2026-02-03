import './App.css';
import { Routes,Route,useLocation } from 'react-router-dom';
import { ToastProvider } from './component/ToastComponent/toastComponent.js';

// ---------- PUBLIC ----------
import Header from './component/Header/header';
import HomePage from './component/HomePage/homePage.js';
import Aboutus from './component/Aboutus/aboutus.js';
import Testimonial from './component/Testimonial/testimonial.js';
import Counter from './component/Counter/counter.js';
import StudentsLogo from './component/StudentsLogo/studentsLogo.js';
import Features from './component/Features/features.js';
import Blog from './component/Blog/blog.js';
import Feedback from './component/Feedback/feedback.js';
import Map from './component/Map/map.js';
import Login from './component/Login/login.js';
import Register from './component/Register/register.js';
import ForgotPassword from './component/ForgotPassword/forgotPassword.js';
import ResetPassword from './component/ResetPassword/resetPassword.js';
import Footer from './component/Footer/footer.js';

// ---------- ADMIN ----------
import AdminHome from './component/AdminHome/adminHome.js';
import ManageStudents from './component/ManageStudents/manageStudents.js';
import EPadmin from './component/EPadmin/epAdmin.js';
import CPadmin from './component/CPadmin/cpAdmin.js';
import AddClass from './component/AddClass/addClass.js';
import AddSubject from './component/AddSubject/addSubject.js';
import AddTopics from './component/AddTopics/addTopics.js';

// ---------- STUDENT ----------
import StudentHome from './component/StudentHome/studentHome.js';
import EPstudent from './component/EPstudent/epStudent.js';
import CPstudent from './component/CPstudent/cpStudent.js';
import CreatePlanner from './component/CreatePlanner/createPlanner.js';
import AddTask from './component/AddTask/addTask.js';
import EditHabit from './component/HabitEdit/habitEdit.js';
import HabitHistory from './component/HabitHistory/habitHistory.js';
import HabitAnalytics from './component/HabitAnalytics/habitAnalytics.js';
import BurnoutStatus from './component/Burnout/burnout.js';
import BurnoutHistory from './component/BurnoutHistory/burnoutHistory.js';
import BurnoutAnalytics from './component/BurnoutAnalytics/burnoutAnalytics.js';
import MyTask from './component/MyTask/myTask.js';
import TimeTable from './component/TimeTable/timetable.js';

function App() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/reset-password");

    return (
      <>
        <ToastProvider>
          {/* Preloader */}
          <div id="preloader">
            <div className="loader" id="loader-1"></div>
          </div>

          {!hideLayout && <Header />}
          
          <Routes>
            {/* PUBLIC UI */}
            <Route path="/" element={
                <>
                  <HomePage />
                  <Aboutus />
                  <Testimonial />
                  <Counter />
                  <StudentsLogo />
                  <Features />
                  <Blog />
                  <Feedback />
                  <Map />
                </>
              }/>
              <Route path="/" element={<HomePage />} />
              <Route path="/aboutus" element={<Aboutus />} />
              <Route path="/features" element={<Features />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path='/login' element={<Login />}/>
              <Route path='/register' element={<Register />}/>
              <Route path='/forgot-password' element={<ForgotPassword />}/>
              <Route path='/reset-password/:token' element={<ResetPassword />}/>
              
              {/* ADMIN UI */}
              <Route path='/admin' element={<AdminHome />}/>
              <Route path='/epadmin' element={<EPadmin />}/>
              <Route path='/cpadmin' element={<CPadmin />}/>
              <Route path='/managestudents' element={<ManageStudents />}/>
              <Route path='/addclass' element={<AddClass />}/>
              <Route path='/addsubject' element={<AddSubject />}/>
              <Route path='/addtopic' element={<AddTopics />}/>
              
              {/* STUDENT UI */}
              <Route path='/student' element={<StudentHome />}/>
              <Route path='/epstudent' element={<EPstudent />}/>
              <Route path='/cpstudent' element={<CPstudent />}/>
              <Route path='/createplan' element={<CreatePlanner />}/>
              <Route path='/addtask' element={<AddTask />}/>
              <Route path='/edit-habit' element={<EditHabit />}/>
              <Route path='/habit-history' element={<HabitHistory />}/>
              <Route path='/habit-analytics' element={<HabitAnalytics />}/>
              <Route path='/burnout-status' element={<BurnoutStatus />}/>
              <Route path='/burnout-history' element={<BurnoutHistory />}/>
              <Route path='/burnout-analytics' element={<BurnoutAnalytics />}/>
              <Route path='/mytask' element={<MyTask />}/>
              <Route path='/timetable' element={<TimeTable />}/>
          </Routes>
          
          {!hideLayout && <Footer />}

          {/* Go to Top Link */}
          <a href="#" className="back-to-top">
            <i className="lni-chevron-up"></i>
          </a>
        </ToastProvider>
      </>
    );
}

export default App;