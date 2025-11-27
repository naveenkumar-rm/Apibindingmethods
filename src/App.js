import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Employeebinding from './Component/Employeebinding';
import ClientBinding from './Component/ClientBinding';
import Studentdatamanagement from './Component/Studentdatamanagement';
import Category from './Component/Category';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Component/Navbar';
import StudentMarks from './Component/StudentMarks';

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/ClientBinding' element={<ClientBinding/>}/>
        <Route path='/Employeebinding' element={<Employeebinding/>}/>
        <Route path='/Category' element={<Category/>}/>
        <Route path='/Studentdatamanagement' element={<Studentdatamanagement/>}/>
        <Route path='/StudentMarks' element={<StudentMarks/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
