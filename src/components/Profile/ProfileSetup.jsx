import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getBranchesForCourse } from '../../data/labsData';
import { User, GraduationCap, BookOpen, Calendar } from 'lucide-react';

const ProfileSetup = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    course: user?.course || '',
    branch: user?.branch || '',
    year: user?.year || ''
  });
  
  const [errors, setErrors] = useState({});
  const [branches, setBranches] = useState([]);

  const courses = ['B.PHARM', 'B.TECH'];
  const years = [1, 2, 3, 4];

  const handleCourseChange = (course) => {
    setFormData({
      ...formData,
      course,
      branch: '' // Reset branch when course changes
    });
    
    const availableBranches = getBranchesForCourse(course);
    setBranches(availableBranches);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.course) {
      newErrors.course = 'Course is required';
    }
    
    if (formData.course === 'B.TECH' && !formData.branch) {
      newErrors.branch = 'Branch is required for B.Tech';
    }
    
    if (!formData.year) {
      newErrors.year = 'Year is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Save profile
      updateProfile({
        name: formData.name.trim(),
        course: formData.course,
        branch: formData.course === 'B.PHARM' ? 'N/A' : formData.branch,
        year: parseInt(formData.year)
      });
      
      // Navigate to dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-success-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Complete Your Profile
            </h1>
            <p className="text-gray-600">
              Tell us about your academic details to personalize your lab experience
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 border ${
                  errors.name ? 'border-danger-500' : 'border-gray-300'
                } rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="text-danger-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Course */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <BookOpen className="w-4 h-4 inline mr-2" />
                Course
              </label>
              <div className="grid grid-cols-2 gap-4">
                {courses.map((course) => (
                  <button
                    key={course}
                    type="button"
                    onClick={() => handleCourseChange(course)}
                    className={`py-4 px-6 rounded-lg border-2 font-semibold transition-all ${
                      formData.course === course
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-primary-300'
                    }`}
                  >
                    {course}
                  </button>
                ))}
              </div>
              {errors.course && (
                <p className="text-danger-500 text-sm mt-1">{errors.course}</p>
              )}
            </div>

            {/* Branch (only for B.Tech) */}
            {formData.course === 'B.TECH' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <GraduationCap className="w-4 h-4 inline mr-2" />
                  Branch / Specialization
                </label>
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className={`w-full px-4 py-3 border ${
                    errors.branch ? 'border-danger-500' : 'border-gray-300'
                  } rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
                >
                  <option value="">Select your branch</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
                {errors.branch && (
                  <p className="text-danger-500 text-sm mt-1">{errors.branch}</p>
                )}
              </div>
            )}

            {/* Year */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Current Year
              </label>
              <div className="grid grid-cols-4 gap-3">
                {years.map((year) => (
                  <button
                    key={year}
                    type="button"
                    onClick={() => setFormData({ ...formData, year })}
                    className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                      formData.year === year
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-primary-300'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
              {errors.year && (
                <p className="text-danger-500 text-sm mt-1">{errors.year}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-4 rounded-lg font-semibold hover:from-primary-700 hover:to-secondary-700 transform hover:scale-[1.02] transition-all shadow-lg"
            >
              Continue to Dashboard
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Note:</span> You'll see labs relevant to your course, branch, and year. 
              You can update your profile later from settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
