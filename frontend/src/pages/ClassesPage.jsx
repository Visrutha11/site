import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ClassesPage = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedClass, setExpandedClass] = useState(null);

  const categories = [
    { value: 'all', label: 'All Classes' },
    { value: 'aari_work', label: 'Aari Work' },
    { value: 'mixology', label: 'Mixology' },
    { value: 'baking', label: 'Baking' },
    { value: 'craft_workshops', label: 'Craft Workshops' },
  ];

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        let url = '/api/classes';
        if (selectedCategory !== 'all') {
          url += `?category=${selectedCategory}`;
        }
        const res = await axios.get(url);
        setClasses(res.data.classes || []);
      } catch (err) {
        console.error('Error fetching classes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, [selectedCategory]);

  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Classes & Training</h1>
          <p className="text-gray-600">Learn from expert instructors</p>
        </div>

        {/* Category Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Filter by Category
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedCategory === cat.value
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-4">
            {loading ? 'Loading...' : `Showing ${classes.length} classes`}
          </p>
        </div>

        {/* Classes */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading classes...</p>
          </div>
        ) : classes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">No classes found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {classes.map((classItem) => (
              <div
                key={classItem._id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200 overflow-hidden"
              >
                {/* Class Header */}
                <div className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {classItem.title}
                      </h2>
                      <p className="text-gray-600 mb-3">
                        {classItem.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                          {getCategoryLabel(classItem.category)}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                          {classItem.skillLevel || 'Beginner'}
                        </span>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          {classItem.duration?.value} {classItem.duration?.unit}
                        </span>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="text-right">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-bold text-gray-900">
                          ₹{classItem.discountPrice || classItem.price}
                        </span>
                        {classItem.discountPrice && (
                          <span className="text-gray-500 line-through">
                            ₹{classItem.price}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {classItem.enrolledStudents?.length || 0} / {classItem.maxStudents} enrolled
                      </p>
                    </div>
                  </div>
                </div>

                {/* Class Details */}
                <div className="p-6 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {/* Schedule */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Schedule</h4>
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">{classItem.schedule?.daysOfWeek?.join(', ')}</span>
                      </p>
                      <p className="text-sm text-gray-600">
                        {classItem.schedule?.startTime} - {classItem.schedule?.endTime}
                      </p>
                    </div>

                    {/* Mode */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Class Mode</h4>
                      <p className="text-sm text-gray-600 capitalize">
                        {classItem.classMode}
                      </p>
                    </div>

                    {/* Materials */}
                    {classItem.materials && classItem.materials.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Materials Needed</h4>
                        <ul className="text-sm text-gray-600">
                          {classItem.materials.slice(0, 2).map((material, idx) => (
                            <li key={idx}>• {material}</li>
                          ))}
                          {classItem.materials.length > 2 && (
                            <li className="text-indigo-600">+ {classItem.materials.length - 2} more</li>
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Students */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Class Size</h4>
                      <p className="text-sm text-gray-600">
                        Max: {classItem.maxStudents} students
                      </p>
                      <p className="text-sm mt-1">
                        {classItem.enrolledStudents?.length >= classItem.maxStudents ? (
                          <span className="text-red-600 font-semibold">Full</span>
                        ) : (
                          <span className="text-green-600 font-semibold">
                            {classItem.maxStudents - (classItem.enrolledStudents?.length || 0)} spots left
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Toggle Syllabus */}
                  <button
                    onClick={() =>
                      setExpandedClass(
                        expandedClass === classItem._id ? null : classItem._id
                      )
                    }
                    className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-2"
                  >
                    <span>{expandedClass === classItem._id ? '▼' : '▶'}</span>
                    {expandedClass === classItem._id
                      ? 'Hide Syllabus'
                      : 'View Full Syllabus'}
                  </button>

                  {/* Syllabus Details */}
                  {expandedClass === classItem._id && classItem.syllabus && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Complete Syllabus ({classItem.syllabus.length} weeks)
                      </h4>
                      <div className="space-y-4">
                        {classItem.syllabus.map((week) => (
                          <div
                            key={week.week}
                            className="p-4 bg-white border border-gray-200 rounded-lg"
                          >
                            <h5 className="font-semibold text-gray-900 mb-2">
                              Week {week.week}: {week.topic}
                            </h5>
                            <p className="text-sm text-gray-600 mb-3">
                              {week.description}
                            </p>

                            {/* Learning Outcomes */}
                            {week.learningOutcomes && week.learningOutcomes.length > 0 && (
                              <div className="mb-3">
                                <p className="text-xs font-semibold text-gray-700 mb-1">
                                  Learning Outcomes:
                                </p>
                                <ul className="text-xs text-gray-600 space-y-1">
                                  {week.learningOutcomes.map((outcome, idx) => (
                                    <li key={idx}>✓ {outcome}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Subtopics */}
                            {week.subtopics && week.subtopics.length > 0 && (
                              <div>
                                <p className="text-xs font-semibold text-gray-700 mb-1">
                                  Topics:
                                </p>
                                <ul className="text-xs text-gray-600 space-y-1">
                                  {week.subtopics.map((subtopic, idx) => (
                                    <li key={idx}>
                                      • {subtopic.title} ({subtopic.duration} min)
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Enroll Button */}
                <div className="p-6 bg-gray-50 border-t border-gray-200 text-right">
                  <button
                    disabled={
                      classItem.enrolledStudents?.length >=
                      classItem.maxStudents
                    }
                    className={`px-8 py-3 rounded-lg font-semibold transition ${
                      classItem.enrolledStudents?.length >=
                      classItem.maxStudents
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {classItem.enrolledStudents?.length >=
                    classItem.maxStudents
                      ? 'Class Full'
                      : 'Enroll Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassesPage;
