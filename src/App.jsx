import React, { useState, useEffect } from 'react';
import { Play, BookOpen, Clock, User, ArrowLeft, BarChart2, Star, CheckCircle, Video, PlayCircle, Layers, Grid } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@radix-ui/react-tooltip';

// Mock data for courses and user progress
const courses = [
  {
    id: 1,
    title: 'Introduction to React',
    instructor: 'Jane Doe',
    description: 'Learn the fundamentals of building modern web applications with React, a popular JavaScript library for building user interfaces.',
    videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
    lessons: [
      { id: 101, title: 'What is React?', duration: '5 min' },
      { id: 102, title: 'Setting up the Environment', duration: '10 min' },
      { id: 103, title: 'Components and Props', duration: '15 min' },
      { id: 104, title: 'State and Hooks', duration: '20 min' },
      { id: 105, title: 'Handling Events', duration: '12 min' },
    ],
    rating: 4.8,
    progress: 75,
    imageUrl: 'https://placehold.co/400x225/1f2937/d1d5db?text=React',
  },
  {
    id: 2,
    title: 'Advanced JavaScript',
    instructor: 'John Smith',
    description: 'Dive deep into advanced JavaScript concepts, including closures, asynchronous programming, and ES6 features.',
    videoUrl: 'https://www.youtube.com/embed/n4D4-2lOa0k',
    lessons: [
      { id: 201, title: 'Asynchronous JavaScript', duration: '15 min' },
      { id: 202, title: 'Promises and Async/Await', duration: '20 min' },
      { id: 203, title: 'Closures and Scope', duration: '18 min' },
    ],
    rating: 4.5,
    progress: 50,
    imageUrl: 'https://placehold.co/400x225/1f2937/d1d5db?text=JS',
  },
  {
    id: 3,
    title: 'Web Design Principles',
    instructor: 'Emily White',
    description: 'Master the core principles of effective web design, from typography and color theory to user experience.',
    videoUrl: 'https://www.youtube.com/embed/c1fB-12n0_E',
    lessons: [
      { id: 301, title: 'Introduction to UI/UX', duration: '10 min' },
      { id: 302, title: 'Color Theory', duration: '12 min' },
      { id: 303, title: 'Typography Essentials', duration: '15 min' },
    ],
    rating: 4.9,
    progress: 0,
    imageUrl: 'https://placehold.co/400x225/1f2937/d1d5db?text=Design',
  },
];

const Header = ({ onNavigate, currentPage }) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm p-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Layers size={32} className="text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800 hidden sm:block">
          E-Learning
        </h1>
      </div>
      <nav className="hidden md:flex space-x-6">
        <button
          onClick={() => onNavigate('home')}
          className={`font-medium transition duration-300 ${currentPage === 'home' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
        >
          Courses
        </button>
        <button
          onClick={() => onNavigate('dashboard')}
          className={`font-medium transition duration-300 ${currentPage === 'dashboard' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
        >
          My Dashboard
        </button>
      </nav>
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition duration-300">
          <User size={20} />
          <span className="hidden sm:block">My Account</span>
        </button>
      </div>
    </header>
  );
};

const CourseCard = ({ course, onCourseClick }) => {
  const { id, title, instructor, rating, progress, imageUrl } = course;
  return (
    <div
      onClick={() => onCourseClick(course)}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden cursor-pointer flex flex-col h-full"
    >
      <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        {progress > 0 && (
          <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {progress}% Completed
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4 flex-grow">{instructor}</p>
        <div className="flex items-center text-yellow-500 mb-4">
          <Star size={16} className="mr-1" />
          <span>{rating}</span>
          <span className="text-gray-500 ml-2 text-sm">(120 reviews)</span>
        </div>
        {progress > 0 && (
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCourseClick(course);
          }}
          className="mt-4 w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
        >
          {progress > 0 ? 'Continue' : 'Start Learning'}
        </button>
      </div>
    </div>
  );
};

const HomePage = ({ onCourseClick }) => (
  <div className="p-8">
    <div className="bg-indigo-600 rounded-3xl p-8 md:p-16 text-center text-white mb-12">
      <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight">
        Your E-Learning Journey Starts Here
      </h2>
      <p className="text-lg mb-8 max-w-2xl mx-auto">
        Explore a world of knowledge with our curated selection of courses and
        expert instructors.
      </p>
      <button className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition duration-300">
        Browse All Courses
      </button>
    </div>
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-2xl font-bold text-gray-800">Popular Courses</h3>
      <button className="text-indigo-600 font-medium hover:underline">
        View All
      </button>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onCourseClick={onCourseClick}
        />
      ))}
    </div>
  </div>
);

const CourseDetailsPage = ({ course, onBack }) => {
  const [activeLesson, setActiveLesson] = useState(course.lessons[0].id);

  return (
    <div className="p-6 md:p-12">
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-indigo-600 mb-6 font-medium transition duration-300"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Courses
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl mb-6">
            <iframe
              className="w-full h-full"
              src={`${course.videoUrl}?autoplay=1&rel=0&modestbranding=1`}
              title="Course Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <img
              src="https://placehold.co/40x40/6366f1/ffffff?text=U"
              alt={course.instructor}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h4 className="text-md font-semibold text-gray-600">Instructor</h4>
              <p className="text-lg font-bold text-gray-800">{course.instructor}</p>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {course.title}
          </h1>
          <p className="text-gray-700 mb-6 text-lg">{course.description}</p>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Course Content</h2>
            <div className="space-y-3">
              {course.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson.id)}
                  className={`flex items-center space-x-3 p-4 rounded-lg cursor-pointer transition-colors duration-200 ${
                    activeLesson === lesson.id
                      ? 'bg-indigo-100 text-indigo-800 font-semibold'
                      : 'bg-white hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {activeLesson === lesson.id ? (
                    <PlayCircle size={20} className="text-indigo-600" />
                  ) : (
                    <Video size={20} />
                  )}
                  <div className="flex-grow">
                    <p className="text-sm">{lesson.title}</p>
                  </div>
                  <span className="text-xs text-gray-500">{lesson.duration}</span>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full bg-indigo-600 text-white font-medium py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = ({ onCourseClick }) => {
  const enrolledCourses = courses.filter((c) => c.progress > 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold text-gray-900">
          My Learning Dashboard
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Track your progress and continue your journey.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {enrolledCourses.length > 0 ? (
          enrolledCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    By {course.instructor}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <PlayCircle size={40} className="text-indigo-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              <button
                onClick={() => onCourseClick(course)}
                className="w-full bg-indigo-600 text-white font-medium py-3 rounded-lg hover:bg-indigo-700 transition duration-300"
              >
                Continue Learning
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <BarChart2 size={64} className="text-gray-400 mx-auto" />
            <p className="mt-4 text-xl text-gray-500">
              You haven't started any courses yet.
            </p>
            <button
              onClick={() => onCourseClick(null, 'home')}
              className="mt-6 text-indigo-600 font-medium hover:underline"
            >
              Explore Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleNavigate = (page, course = null) => {
    setCurrentPage(page);
    setSelectedCourse(course);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onCourseClick={(course) => handleNavigate('courseDetails', course)} />;
      case 'courseDetails':
        return <CourseDetailsPage course={selectedCourse} onBack={() => handleNavigate('home')} />;
      case 'dashboard':
        return <DashboardPage onCourseClick={(course) => handleNavigate('courseDetails', course)} />;
      default:
        return <HomePage onCourseClick={(course) => handleNavigate('courseDetails', course)} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans antialiased text-gray-900">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main>{renderPage()}</main>
    </div>
  );
}
