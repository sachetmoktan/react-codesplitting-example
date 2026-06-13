import { Link, Outlet, Route, Routes } from 'react-router';
import './App.css';
import Home from './components/Home'; // no lazy loading

import { lazy, Suspense } from 'react';
// import Profile from './components/Profile';
const Profile = lazy(() => import('./components/Profile')); // simply lazy loading

const ProfileDetail = lazy(() => increaseLoadTime(1000).then(() => import('./components/ProfileDetail'))); // increaseLoadTime to simulate increase in load time of the import file

const ProfileSettings = lazy(() =>
  import('./components/ProfileSettings').then(module => {
    return { default: module.ProfileSettings };
  }),
); // since ProfileSettings component is not default exported and lazy expects default so we need to do this way
// Its better to use export default

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/profile' element={<ProfileWrapper />}>
          <Route path='/profile' element={<Profile />} />
          <Route path='/profile/details' element={<ProfileDetail />} />
          <Route path='/profile/settings' element={<ProfileSettings />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

// Route Wrapper
function ProfileWrapper() {
  return (
    <>
      <nav style={{ display: 'flex', justifyContent: 'space-around' }}>
        <Link to='/profile'>Profile Main</Link>
        <Link to='/profile/settings'>Profile Settings</Link>
        <Link to='/profile/details'>Profile Details</Link>
      </nav>
      <Suspense fallback={<h2>Profile Loading...</h2>}>
        <Outlet />
      </Suspense>
    </>
  );
}

// To increase time before downloading import so to simulate fallback behavior simulating slow internet connection or downloading large file
function increaseLoadTime(time: number) {
  return new Promise(resolve => {
    setTimeout(resolve, time);
  });
}
