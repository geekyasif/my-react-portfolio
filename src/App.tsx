import React, { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ThemeProvider } from "./context/ThemeProvider";
import UserProvider from "./context/UserProvider";
import Home from "./pages/Home";

const ProjectsPage = lazy(() => import("./pages/projects"));
const ProjectDetails = lazy(() => import("./pages/project-details"));

function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-72 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-64 rounded-2xl bg-slate-100 dark:bg-slate-900" />
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
        / 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-md mb-6">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
      >
        Back to Home
      </Link>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-200">
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route
                  path="/project-details/:slug"
                  element={<ProjectDetails />}
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
