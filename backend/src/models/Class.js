import mongoose from 'mongoose';

const classSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Class title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    category: {
      type: String,
      enum: ['aari_work', 'mixology', 'baking', 'craft_workshops'],
      required: [true, 'Category is required'],
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    instructorName: String,
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: Number,
    maxStudents: {
      type: Number,
      required: true,
      min: 1,
    },
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    duration: {
      value: Number,
      unit: {
        type: String,
        enum: ['hours', 'days', 'weeks'],
      },
    },
    schedule: {
      daysOfWeek: [String], // ['Monday', 'Wednesday', 'Friday']
      startTime: String, // HH:MM format
      endTime: String,
    },
    classMode: {
      type: String,
      enum: ['online', 'offline', 'hybrid'],
      default: 'online',
    },
    location: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
    materials: [String], // Required materials for the class
    skillLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'all-levels'],
      default: 'beginner',
    },
    syllabus: [
      {
        week: Number,
        topic: String,
        description: String,
        learningOutcomes: [String],
        subtopics: [
          {
            title: String,
            description: String,
            duration: Number, // in minutes
          },
        ],
      },
    ],
    image: {
      url: String,
      publicId: String,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        rating: Number,
        comment: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Class', classSchema);
