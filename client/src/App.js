import React, { Fragment, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/layout/Navbar';
import Landing from './components/layout/Landing';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import Alert from './components/layout/Alert';
import { loadUser } from './actions/auth';
import setAuthToken from './utils/setAuthToken';
import Dashboard from './components/dashboard/Dashboard';
import PrivateRoute from './components/routing/PrivateRoute';
import CreateProfile from './components/profile-forms/CreateProfile';
import EditProfile from './components/profile-forms/EditProfile';
import AddExperience from './components/profile-forms/AddExperience';
import AddEducation from './components/profile-forms/AddEducation';
import Profiles from './components/profiles/Profiles';

//Redux
import { Provider } from 'react-redux';
import store from './store';


if (localStorage.token) {
  // Set auth token header auth
  setAuthToken(localStorage.token);
}


const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <Provider store={store}>
      <Router>
        <Fragment>
          <Navbar />
          <div className='container'><Alert /></div>

          <Routes>
            <Route exact path='/' element={<Landing />} />

            <Route exact path='/register' element={<div className='container'><Register /></div>} />
            <Route exact path='/login' element={<div className='container'><Login /></div>} />
            <Route exact path='/profiles' element={<div className='container'><profiles /></div>} />

            
            <Route exact path='/dashboard' element={<PrivateRoute />}>
              <Route exact path='' element={<div className='container'><Dashboard /></div>} />
            </Route>
            <Route exact path='/create-profile' element={<PrivateRoute />}>
              <Route exact path='' element={<div className='container'><CreateProfile /></div>} />
            </Route>
            <Route exact path='/edit-profile' element={<PrivateRoute />}>
              <Route exact path='' element={<div className='container'><EditProfile /></div>} />
            </Route>
            <Route exact path='/add-experience' element={<PrivateRoute />}>
              <Route exact path='' element={<div className='container'><AddExperience /></div>} />
            </Route>
            <Route exact path='/add-education' element={<PrivateRoute />}>
              <Route exact path='' element={<div className='container'><AddEducation /></div>} />
            </Route>
            <Route path='*' element={<h1>404 Not Found</h1>


            } />

          </Routes>

        </Fragment>
      </Router>
    </Provider >
  )
}

export default App;
