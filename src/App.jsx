// // src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";
// import Layout from "./components/layout/Layout";
// import ProtectedRoute from "./components/routing/ProtectedRoute";

// import LoginPage from "./features/auth/LoginPage";
// import DashboardHome from "./features/dashboard/DashboardHome";
// import ApiKeysPage from "./features/apiKeys/ApiKeysPage";
// import UploadPage from "./features/uploads/UploadPage";
// import PincodesPage from "./features/pincodes/PincodesPage";
// import IfscPage from "./features/ifsc/IfscPage";

// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           {/* Public */}
//           <Route path="/login" element={<LoginPage />} />

//           {/* Protected */}
//           <Route
//             path="/*"
//             element={
//               <ProtectedRoute>
//                 <Layout>
//                   <Routes>
//                     <Route path="/" element={<DashboardHome />} />
//                     <Route path="/api-keys" element={<ApiKeysPage />} />
//                     <Route path="/upload" element={<UploadPage />} />
//                     <Route path="/pincodes" element={<PincodesPage/>}/>
//                     <Route path="/ifsc" element={<IfscPage />} />
//                   </Routes>
//                 </Layout>
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }


// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/routing/ProtectedRoute";

import LoginPage from "./features/auth/LoginPage";
import DashboardHome from "./features/dashboard/DashboardHome";
import ApiKeysPage from "./features/apiKeys/ApiKeysPage";
import UploadPage from "./features/uploads/UploadPage";
import PincodesPage from "./features/pincodes/PincodesPage";
import IfscPage from "./features/ifsc/IfscPage";
import UsersPage from "./features/users/UsersPage";
import UserDetailPage from "./features/users/UserDetailPage";

export default function App() {
  return (
 
        <Routes>
          {/* Public route: admin login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected admin area */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/users/:userId" element={<UserDetailPage />} />
                    <Route path="/api-keys" element={<ApiKeysPage />} />
                    <Route path="/upload" element={<UploadPage />} />
                    <Route path="/pincodes" element={<PincodesPage />} />
                    <Route path="/ifsc" element={<IfscPage />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
    
  );
}
